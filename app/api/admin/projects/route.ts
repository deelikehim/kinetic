import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AdminError, publishAdminProject, removeAdminProject, type Discipline } from '@/lib/admin-projects'
import { normalizeSiteUrl } from '@/lib/site-fetch'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const publishSchema = z.object({
  url: z.string().trim().min(4).max(2048),
  title: z.string().trim().min(1).max(70),
  description: z.string().trim().min(1).max(90),
  category: z.string().trim().min(1).max(40).regex(/^[A-Za-z0-9 &/\-·+.,']+$/, 'Use letters, numbers and simple separators in the category.'),
  type: z.string().trim().min(1).max(50),
  discipline: z.enum(['architecture', 'digital', 'editorial', 'hospitality', 'education', 'innovation', 'studio']),
  year: z.string().trim().regex(/^\d{4}$/, 'Use a four-digit year.'),
  alt: z.string().trim().min(1).max(160),
  imageToken: z.string().regex(/^[a-f0-9]{32}$/).nullable().optional(),
})

function refreshSite() {
  revalidatePath('/', 'layout')
  revalidatePath('/work')
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Send a valid request.' }, { status: 400 })
  }

  const parsed = publishSchema.safeParse(body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return NextResponse.json({ error: firstIssue?.message || 'Check the project details and try again.' }, { status: 400 })
  }

  let url: string
  try {
    url = normalizeSiteUrl(parsed.data.url).href
  } catch {
    return NextResponse.json({ error: 'The website link is not valid.' }, { status: 400 })
  }

  try {
    const project = await publishAdminProject({
      url,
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
    if (error instanceof AdminError) {
      return NextResponse.json({ error: error.message }, { status: 422 })
    }
    console.error('[admin/projects] publish failed:', error)
    return NextResponse.json({ error: 'The project could not be saved. Please try again.' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  const slug = new URL(request.url).searchParams.get('slug') ?? ''
  try {
    await removeAdminProject(slug)
    refreshSite()
    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof AdminError) {
      return NextResponse.json({ error: error.message }, { status: 422 })
    }
    console.error('[admin/projects] remove failed:', error)
    return NextResponse.json({ error: 'The project could not be removed. Please try again.' }, { status: 500 })
  }
}
