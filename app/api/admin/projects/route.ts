import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AdminError, moveAdminProject, publishAdminProject, removeAdminProject, updateAdminProject, type Discipline } from '@/lib/admin-projects'
import { normalizeSiteUrl } from '@/lib/site-fetch'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const slugSchema = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'That project could not be found.')

const projectFieldsSchema = z.object({
  url: z.string().trim().min(4).max(2048),
  title: z.string().trim().min(1).max(70),
  description: z.string().trim().min(1).max(90),
  category: z.string().trim().min(1).max(40).regex(/^[A-Za-z0-9 &/\-·+.,']+$/, 'Use letters, numbers and simple separators in the category.'),
  type: z.string().trim().min(1).max(50),
  discipline: z.enum(['architecture', 'digital', 'editorial', 'hospitality', 'education', 'innovation', 'studio']),
  year: z.string().trim().regex(/^\d{4}$/, 'Use a four-digit year.'),
  alt: z.string().trim().min(1).max(160),
})

const publishSchema = projectFieldsSchema.extend({
  imageToken: z.string().regex(/^[a-f0-9]{32}$/).nullable().optional(),
})

const updateSchema = projectFieldsSchema.extend({
  slug: slugSchema,
})

const moveSchema = z.object({
  slug: slugSchema,
  direction: z.enum(['up', 'down']),
})

function refreshSite() {
  revalidatePath('/', 'layout')
  revalidatePath('/work')
}

async function readJson(request: Request): Promise<{ ok: true; body: unknown } | { ok: false; response: NextResponse }> {
  try {
    return { ok: true, body: await request.json() }
  } catch {
    return { ok: false, response: NextResponse.json({ error: 'Send a valid request.' }, { status: 400 }) }
  }
}

function normalizeUrl(value: string): { ok: true; url: string } | { ok: false; response: NextResponse } {
  try {
    return { ok: true, url: normalizeSiteUrl(value).href }
  } catch {
    return { ok: false, response: NextResponse.json({ error: 'The website link is not valid.' }, { status: 400 }) }
  }
}

function adminErrorResponse(error: unknown, fallback: string): NextResponse {
  if (error instanceof AdminError) {
    return NextResponse.json({ error: error.message }, { status: 422 })
  }
  console.error('[admin/projects] request failed:', error)
  return NextResponse.json({ error: fallback }, { status: 500 })
}

export async function POST(request: Request) {
  const payload = await readJson(request)
  if (!payload.ok) return payload.response

  const parsed = publishSchema.safeParse(payload.body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return NextResponse.json({ error: firstIssue?.message || 'Check the project details and try again.' }, { status: 400 })
  }

  const url = normalizeUrl(parsed.data.url)
  if (!url.ok) return url.response

  try {
    const project = await publishAdminProject({
      url: url.url,
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      type: parsed.data.type,
      discipline: parsed.data.discipline as Discipline,
      year: parsed.data.year,
      alt: parsed.data.alt,
      imageToken: parsed.data.imageToken ?? null,
    })
    refreshSite()
    return NextResponse.json({ project }, { status: 201 })
  } catch (error) {
    return adminErrorResponse(error, 'The project could not be saved. Please try again.')
  }
}

export async function PATCH(request: Request) {
  const payload = await readJson(request)
  if (!payload.ok) return payload.response

  const parsed = updateSchema.safeParse(payload.body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return NextResponse.json({ error: firstIssue?.message || 'Check the project details and try again.' }, { status: 400 })
  }

  const url = normalizeUrl(parsed.data.url)
  if (!url.ok) return url.response

  try {
    const project = await updateAdminProject(parsed.data.slug, {
      url: url.url,
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      type: parsed.data.type,
      discipline: parsed.data.discipline as Discipline,
      year: parsed.data.year,
      alt: parsed.data.alt,
    })
    refreshSite()
    return NextResponse.json({ project })
  } catch (error) {
    return adminErrorResponse(error, 'The project could not be saved. Please try again.')
  }
}

export async function PUT(request: Request) {
  const payload = await readJson(request)
  if (!payload.ok) return payload.response

  const parsed = moveSchema.safeParse(payload.body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'That slide could not be moved.' }, { status: 400 })
  }

  try {
    const projects = await moveAdminProject(parsed.data.slug, parsed.data.direction)
    refreshSite()
    return NextResponse.json({ projects })
  } catch (error) {
    return adminErrorResponse(error, 'The slide could not be moved. Please try again.')
  }
}

export async function DELETE(request: Request) {
  const slug = new URL(request.url).searchParams.get('slug') ?? ''
  try {
    await removeAdminProject(slug)
    refreshSite()
    return NextResponse.json({ ok: true })
  } catch (error) {
    return adminErrorResponse(error, 'The project could not be removed. Please try again.')
  }
}
