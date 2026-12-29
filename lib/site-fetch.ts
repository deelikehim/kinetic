import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'

export class SiteFetchError extends Error {}

const USER_AGENT = 'Mozilla/5.0 (compatible; SetalStudioAdmin/1.0)'
const MAX_HTML_BYTES = 1_500_000
const MAX_IMAGE_BYTES = 6_000_000
const MAX_REDIRECTS = 4
const FETCH_TIMEOUT_MS = 12_000
const MAX_TEXT_EXCERPT = 5_000

export type FetchedImage = {
  bytes: Buffer
  ext: 'jpg' | 'png' | 'webp' | 'gif' | 'avif'
}

export type SiteMetadata = {
  finalUrl: URL
  title: string
  description: string
  siteName: string
  imageCandidates: string[]
  textExcerpt: string
}

export function normalizeSiteUrl(input: string): URL {
  const trimmed = input.trim()
  if (!trimmed || trimmed.length > 2048) throw new SiteFetchError('Paste a full website link.')
  const withProtocol = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  let url: URL
  try {
    url = new URL(withProtocol)
  } catch {
    throw new SiteFetchError('That does not look like a valid link.')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new SiteFetchError('Only http and https links are supported.')
  if (url.username || url.password) throw new SiteFetchError('Links with a username or password are not supported.')
  url.hash = ''
  return url
}

function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number)
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true
  const [a, b] = parts
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19)) ||
    (a === 198 && b === 51) ||
    (a === 203 && b === 0)
  )
}

function isPrivateIpv6(ip: string): boolean {
  const value = ip.toLowerCase().split('%')[0]
  if (value === '::' || value === '::1') return true
  const mapped = value.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
  if (mapped) return isPrivateIpv4(mapped[1])
  return !/^[23][0-9a-f]{0,3}:/.test(value)
}

async function assertPublicHost(url: URL): Promise<void> {
  const host = url.hostname.toLowerCase()
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal') || host.endsWith('.home.arpa')) {
    throw new SiteFetchError('Only public websites can be added.')
  }
  if (isIP(host) === 4) {
    if (isPrivateIpv4(host)) throw new SiteFetchError('Only public websites can be added.')
    return
  }
  if (isIP(host) === 6) {
    if (isPrivateIpv6(host)) throw new SiteFetchError('Only public websites can be added.')
    return
  }
  let addresses: { address: string }[]
  try {
    addresses = await lookup(host, { all: true, verbatim: true })
  } catch {
    throw new SiteFetchError(`Could not find ${host}. Check the link and try again.`)
  }
  const blocked = addresses.some((entry) => (isIP(entry.address) === 6 ? isPrivateIpv6(entry.address) : isPrivateIpv4(entry.address)))
  if (!addresses.length || blocked) throw new SiteFetchError('Only public websites can be added.')
}

async function safeFetch(start: URL, accept: string): Promise<{ response: Response; finalUrl: URL }> {
  let current = start
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertPublicHost(current)
    let response: Response
    try {
      response = await fetch(current, {
        redirect: 'manual',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: { accept, 'user-agent': USER_AGENT, 'accept-language': 'en' },
        cache: 'no-store',
      })
    } catch {
      throw new SiteFetchError(`Could not reach ${current.host}. The site may be offline or blocking visitors.`)
    }
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location')
      if (!location) throw new SiteFetchError('The site sent an invalid redirect.')
      let next: URL
      try {
        next = new URL(location, current)
      } catch {
        throw new SiteFetchError('The site sent an invalid redirect.')
      }
      if (next.protocol !== 'http:' && next.protocol !== 'https:') throw new SiteFetchError('The site redirected to an unsupported address.')
      next.hash = ''
      current = next
      continue
    }
    return { response, finalUrl: current }
  }
  throw new SiteFetchError('The site redirected too many times.')
}

async function readLimited(response: Response, maxBytes: number): Promise<Buffer> {
  const reader = response.body?.getReader()
  if (!reader) return Buffer.alloc(0)
  const chunks: Buffer[] = []
  let total = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (!value) continue
    total += value.byteLength
    if (total > maxBytes) {
      await reader.cancel()
      break
    }
    chunks.push(Buffer.from(value))
  }
  return Buffer.concat(chunks)
}

function decodeCodePoint(code: number): string {
  if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return ''
  try {
    return String.fromCodePoint(code)
  } catch {
    return ''
  }
}

function decodeEntities(input: string): string {
  const named: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' }
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => decodeCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => decodeCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (match, name: string) => named[name.toLowerCase()] ?? match)
}

function readAttributes(tag: string): Record<string, string> {
  const attributes: Record<string, string> = {}
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g
  let match: RegExpExecArray | null
  while ((match = attrRe.exec(tag))) {
    attributes[match[1].toLowerCase()] = decodeEntities(match[3] ?? match[4] ?? match[5] ?? '').trim()
  }
  return attributes
}

function resolveHttpUrl(raw: string, base: URL): URL | null {
  if (!raw) return null
  try {
    const resolved = new URL(raw, base)
    return resolved.protocol === 'http:' || resolved.protocol === 'https:' ? resolved : null
  } catch {
    return null
  }
}

function collectJsonLdImages(value: unknown, out: string[]): void {
  if (!value) return
  if (typeof value === 'string') {
    out.push(value)
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) collectJsonLdImages(item, out)
    return
  }
  if (typeof value === 'object') {
    const record = value as Record<string, unknown>
    if ('image' in record) collectJsonLdImages(record.image, out)
    if ('thumbnailUrl' in record) collectJsonLdImages(record.thumbnailUrl, out)
    if ('logo' in record) collectJsonLdImages(record.logo, out)
    if ('url' in record) collectJsonLdImages(record.url, out)
  }
}

function parseSiteHtml(html: string, finalUrl: URL): Omit<SiteMetadata, 'finalUrl'> {
  const meta: Record<string, string> = {}
  const metaRe = /<meta\b[^>]*>/gi
  let match: RegExpExecArray | null
  while ((match = metaRe.exec(html))) {
    const attrs = readAttributes(match[0])
    const key = (attrs.property || attrs.name || attrs.itemprop || '').toLowerCase()
    if (key && attrs.content && !meta[key]) meta[key] = attrs.content
  }

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  const title = decodeEntities(titleMatch?.[1] ?? '').replace(/\s+/g, ' ').trim()
  const description = meta['og:description'] || meta['twitter:description'] || meta.description || ''
  const siteName = meta['og:site_name'] || meta['application-name'] || ''

  const rawCandidates: string[] = [
    meta['og:image'],
    meta['og:image:secure_url'],
    meta['og:image:url'],
    meta['twitter:image'],
    meta['twitter:image:src'],
  ].filter(Boolean)

  const linkRe = /<link\b[^>]*>/gi
  while ((match = linkRe.exec(html))) {
    const attrs = readAttributes(match[0])
    const rel = (attrs.rel || '').toLowerCase()
    if (rel === 'image_src' && attrs.href) rawCandidates.push(attrs.href)
  }

  const jsonLdRe = /<script[^>]+type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  while ((match = jsonLdRe.exec(html))) {
    try {
      collectJsonLdImages(JSON.parse(match[1]), rawCandidates)
    } catch {
      // malformed structured data is common; ignore it
    }
  }

  const imgRe = /<img\b[^>]*>/gi
  let imgCount = 0
  while ((match = imgRe.exec(html)) && imgCount < 3) {
    const attrs = readAttributes(match[0])
    const src = attrs.src || attrs['data-src'] || ''
    if (!src || src.startsWith('data:')) continue
    if (/\.(svg|ico)(\?|$)/i.test(src)) continue
    const width = Number(attrs.width)
    if (width && width < 300) continue
    rawCandidates.push(src)
    imgCount += 1
  }

  const imageCandidates: string[] = []
  for (const raw of rawCandidates) {
    const resolved = resolveHttpUrl(raw, finalUrl)
    if (!resolved || /\.(svg|ico)(\?|$)/i.test(resolved.pathname)) continue
    const href = resolved.href
    if (!imageCandidates.includes(href)) imageCandidates.push(href)
    if (imageCandidates.length >= 6) break
  }

  const visibleText = html
    .replace(/<(script|style|noscript|svg|template|iframe)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
  const textExcerpt = decodeEntities(visibleText).replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT_EXCERPT)

  return { title, description, siteName, imageCandidates, textExcerpt }
}

export async function readSite(url: URL): Promise<SiteMetadata> {
  const { response, finalUrl } = await safeFetch(url, 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5')
  if (!response.ok) throw new SiteFetchError(`The site answered with status ${response.status}.`)
  const contentType = (response.headers.get('content-type') || '').toLowerCase()
  if (contentType && !contentType.includes('html') && !contentType.includes('xml')) {
    throw new SiteFetchError('That link is not a web page.')
  }
  const html = (await readLimited(response, MAX_HTML_BYTES)).toString('utf8')
  return { finalUrl, ...parseSiteHtml(html, finalUrl) }
}

const CONTENT_TYPE_EXT: Record<string, FetchedImage['ext']> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/pjpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
}

function sniffImageExt(bytes: Buffer): FetchedImage['ext'] | null {
  if (bytes.length < 12) return null
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg'
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'png'
  if (bytes.subarray(0, 4).toString('ascii') === 'GIF8') return 'gif'
  if (bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP') return 'webp'
  if (bytes.subarray(4, 8).toString('ascii') === 'ftyp' && bytes.subarray(8, 12).toString('ascii').startsWith('avif')) return 'avif'
  return null
}

export async function downloadImage(rawUrl: string, baseUrl: URL): Promise<FetchedImage | null> {
  const url = resolveHttpUrl(rawUrl, baseUrl)
  if (!url) return null
  try {
    const { response } = await safeFetch(url, 'image/avif,image/webp,image/apng,image/*;q=0.8')
    if (!response.ok) return null
    const contentType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
    const declaredExt = CONTENT_TYPE_EXT[contentType] ?? null
    if (contentType && !declaredExt && !contentType.startsWith('application/octet-stream') && !contentType.startsWith('binary/octet-stream')) return null
    const bytes = await readLimited(response, MAX_IMAGE_BYTES)
    if (bytes.length < 512) return null
    const ext = declaredExt ?? sniffImageExt(bytes)
    if (!ext) return null
    return { bytes, ext }
  } catch {
    return null
  }
}
