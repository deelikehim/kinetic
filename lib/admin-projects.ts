import { randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import type { PortfolioProject } from '@/lib/portfolio-types'

export const PROJECT_DISCIPLINES = ['architecture', 'digital', 'editorial', 'hospitality', 'education', 'innovation', 'studio'] as const
export type Discipline = (typeof PROJECT_DISCIPLINES)[number]

export const IMAGE_EXTENSIONS = ['jpg', 'png', 'webp', 'gif', 'avif'] as const
export type ImageExtension = (typeof IMAGE_EXTENSIONS)[number]

export class AdminError extends Error {}

export type AdminProject = PortfolioProject & { addedAt: string }

type ManifestItem = { slug: string; addedAt: string }

type ProjectFields = {
  title: string
  description: string
  category: string
  type: string
  discipline: Discipline
  year: string
  image: string
  alt: string
  url: string
}

function paths() {
  const root = process.cwd()
  const setalDir = path.join(root, 'public', 'setal')
  return {
    projectsDir: path.join(root, '.v0-cms', 'projects'),
    manifestPath: path.join(root, '.v0-cms', 'admin-projects.json'),
    setalDir,
    tmpDir: path.join(setalDir, 'admin-tmp'),
  }
}

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/

function isFilesystemError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && 'code' in error
}

function readOnlyMessage(error: unknown): never {
  const code = isFilesystemError(error) ? error.code : undefined
  if (code === 'EROFS' || code === 'EACCES' || code === 'EPERM') {
    throw new AdminError('This running copy of the website cannot write files. Run the site from the workspace to publish projects.')
  }
  throw error
}

export function slugifyTitle(input: string): string {
  const slug = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return slug || 'project'
}

export function cleanText(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim()
}

export function isImageToken(token: unknown): token is string {
  return typeof token === 'string' && /^[a-f0-9]{32}$/.test(token)
}

async function readManifest(): Promise<ManifestItem[]> {
  try {
    const raw = await fs.readFile(paths().manifestPath, 'utf8')
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item): item is ManifestItem => Boolean(item) && typeof item.slug === 'string' && SLUG_RE.test(item.slug))
      .map((item) => ({ slug: item.slug, addedAt: typeof item.addedAt === 'string' ? item.addedAt : new Date().toISOString() }))
  } catch {
    return []
  }
}

async function writeManifest(items: ManifestItem[]): Promise<void> {
  const { manifestPath } = paths()
  try {
    await fs.mkdir(path.dirname(manifestPath), { recursive: true })
    await fs.writeFile(manifestPath, `${JSON.stringify(items, null, 2)}\n`, 'utf8')
  } catch (error) {
    readOnlyMessage(error)
  }
}

function parseFrontmatter(source: string): Record<string, string | number> {
  const data: Record<string, string | number> = {}
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) return data
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator <= 0) continue
    const key = line.slice(0, separator).trim()
    const raw = line.slice(separator + 1).trim()
    let value = raw
    if (raw.startsWith('"')) {
      try {
        value = String(JSON.parse(raw))
      } catch {
        value = raw.replace(/^"|"$/g, '')
      }
    } else if (raw.startsWith("'") && raw.endsWith("'")) {
      value = raw.slice(1, -1).replace(/''/g, "'")
    }
    data[key] = key === 'order' ? Number(value) : value
  }
  return data
}

async function readProjectFile(slug: string): Promise<(PortfolioProject & { status: string }) | null> {
  if (!SLUG_RE.test(slug)) return null
  try {
    const source = await fs.readFile(path.join(paths().projectsDir, `${slug}.md`), 'utf8')
    const data = parseFrontmatter(source)
    return {
      slug,
      name: String(data.title ?? ''),
      category: String(data.category ?? ''),
      type: String(data.type ?? ''),
      discipline: String(data.discipline ?? 'digital'),
      description: String(data.description ?? ''),
      year: String(data.year ?? ''),
      image: String(data.image ?? ''),
      alt: String(data.alt ?? ''),
      url: String(data.url ?? ''),
      order: Number.isFinite(Number(data.order)) ? Number(data.order) : 0,
      status: String(data.status ?? 'published'),
    }
  } catch {
    return null
  }
}

function serializeProject(fields: ProjectFields, order: number): string {
  return [
    '---',
    `title: ${JSON.stringify(fields.title)}`,
    `description: ${JSON.stringify(fields.description)}`,
    `category: ${JSON.stringify(fields.category)}`,
    `type: ${JSON.stringify(fields.type)}`,
    `discipline: ${fields.discipline}`,
    `year: ${JSON.stringify(fields.year)}`,
    `image: ${JSON.stringify(fields.image)}`,
    `alt: ${JSON.stringify(fields.alt)}`,
    `url: ${JSON.stringify(fields.url)}`,
    `order: ${order}`,
    'status: published',
    '---',
    '',
  ].join('\n')
}

async function existingSlugs(): Promise<Set<string>> {
  try {
    const files = await fs.readdir(paths().projectsDir)
    return new Set(files.filter((file) => file.endsWith('.md')).map((file) => file.slice(0, -3)))
  } catch {
    return new Set()
  }
}

async function nextOrder(): Promise<number> {
  const { projectsDir } = paths()
  let max = -1
  try {
    const files = (await fs.readdir(projectsDir)).filter((file) => file.endsWith('.md'))
    for (const file of files) {
      try {
        const source = await fs.readFile(path.join(projectsDir, file), 'utf8')
        const order = Number(parseFrontmatter(source).order)
        if (Number.isFinite(order) && order > max) max = order
      } catch {
        // skip unreadable entries
      }
    }
  } catch {
    // no projects directory yet
  }
  return max + 1
}

async function uniqueSlug(base: string): Promise<string> {
  const taken = await existingSlugs()
  if (!taken.has(base)) return base
  for (let suffix = 2; suffix < 1000; suffix += 1) {
    const candidate = `${base}-${suffix}`
    if (!taken.has(candidate)) return candidate
  }
  return `${base}-${Date.now()}`
}

export async function cleanupTempImages(): Promise<void> {
  const { tmpDir } = paths()
  try {
    const files = await fs.readdir(tmpDir)
    const cutoff = Date.now() - 60 * 60 * 1000
    await Promise.all(
      files.map(async (file) => {
        const filePath = path.join(tmpDir, path.basename(file))
        try {
          const stat = await fs.stat(filePath)
          if (stat.mtimeMs < cutoff) await fs.unlink(filePath)
        } catch {
          // file already removed
        }
      }),
    )
  } catch {
    // nothing to clean
  }
}

export async function storeTempImage(bytes: Buffer, ext: ImageExtension): Promise<{ token: string; previewPath: string }> {
  if (!IMAGE_EXTENSIONS.includes(ext)) throw new AdminError('That image format is not supported.')
  const { tmpDir } = paths()
  const token = randomUUID().replace(/-/g, '')
  try {
    await fs.mkdir(tmpDir, { recursive: true })
    await fs.writeFile(path.join(tmpDir, `${token}.${ext}`), bytes)
  } catch (error) {
    readOnlyMessage(error)
  }
  return { token, previewPath: `/setal/admin-tmp/${token}.${ext}` }
}

export type PublishProjectInput = {
  url: string
  title: string
  description: string
  category: string
  type: string
  discipline: Discipline
  year: string
  alt: string
  imageToken: string | null
}

export async function publishAdminProject(input: PublishProjectInput): Promise<PortfolioProject> {
  const { projectsDir, tmpDir, setalDir } = paths()
  const fields: ProjectFields = {
    title: cleanText(input.title),
    description: cleanText(input.description),
    category: cleanText(input.category).toUpperCase(),
    type: cleanText(input.type),
    discipline: input.discipline,
    year: cleanText(input.year),
    image: '',
    alt: cleanText(input.alt),
    url: input.url,
  }
  if (!fields.title || !fields.description || !fields.category || !fields.type || !fields.alt) {
    throw new AdminError('Some project details are empty. Fill them in and try again.')
  }

  try {
    await fs.mkdir(projectsDir, { recursive: true })
  } catch (error) {
    readOnlyMessage(error)
  }

  const slug = await uniqueSlug(slugifyTitle(fields.title))
  const order = await nextOrder()

  if (input.imageToken) {
    if (!isImageToken(input.imageToken)) throw new AdminError('The image could not be found. Generate the project again.')
    try {
      const files = await fs.readdir(tmpDir)
      const match = files.find((file) => file.startsWith(`${input.imageToken}.`) && IMAGE_EXTENSIONS.some((ext) => file.endsWith(`.${ext}`)))
      if (match) {
        const ext = match.split('.').pop() as ImageExtension
        const destination = path.join(setalDir, `${slug}.${ext}`)
        try {
          await fs.rename(path.join(tmpDir, match), destination)
        } catch {
          await fs.copyFile(path.join(tmpDir, match), destination)
          await fs.unlink(path.join(tmpDir, match)).catch(() => {})
        }
        fields.image = `/setal/${slug}.${ext}`
      }
    } catch (error) {
      readOnlyMessage(error)
    }
  }

  try {
    await fs.writeFile(path.join(projectsDir, `${slug}.md`), serializeProject(fields, order), 'utf8')
  } catch (error) {
    readOnlyMessage(error)
  }

  const manifest = await readManifest()
  manifest.push({ slug, addedAt: new Date().toISOString() })
  await writeManifest(manifest)

  return {
    slug,
    name: fields.title,
    category: fields.category,
    type: fields.type,
    discipline: fields.discipline,
    description: fields.description,
    year: fields.year,
    image: fields.image,
    alt: fields.alt,
    url: fields.url,
    order,
  }
}

export async function listAdminProjects(): Promise<AdminProject[]> {
  const manifest = await readManifest()
  const projects: AdminProject[] = []
  for (const item of manifest) {
    const project = await readProjectFile(item.slug)
    if (!project) continue
    const { status: _status, ...rest } = project
    projects.push({ ...rest, addedAt: item.addedAt })
  }
  return projects.sort((first, second) => second.addedAt.localeCompare(first.addedAt))
}

export async function removeAdminProject(slug: string): Promise<void> {
  if (!SLUG_RE.test(slug)) throw new AdminError('That project could not be found.')
  const { projectsDir, setalDir } = paths()
  const manifest = await readManifest()
  if (!manifest.some((item) => item.slug === slug)) {
    throw new AdminError('Only projects added from this page can be removed here.')
  }

  const project = await readProjectFile(slug)
  try {
    await fs.unlink(path.join(projectsDir, `${slug}.md`)).catch(() => {})
  } catch (error) {
    readOnlyMessage(error)
  }

  const image = project?.image ?? ''
  if (/^\/setal\/[a-z0-9][a-z0-9-]*\.(jpg|png|webp|gif|avif)$/.test(image)) {
    const fileName = path.basename(image)
    const target = path.join(setalDir, fileName)
    if (path.dirname(target) === setalDir) {
      await fs.unlink(target).catch(() => {})
    }
  }

  await writeManifest(manifest.filter((item) => item.slug !== slug))
}
