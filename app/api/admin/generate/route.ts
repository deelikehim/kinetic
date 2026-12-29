import { NextResponse } from 'next/server'
import { z } from 'zod'
import { generateProject } from '@/lib/admin-generation'
import { AdminError, cleanupTempImages } from '@/lib/admin-projects'
import { SiteFetchError } from '@/lib/site-fetch'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const requestSchema = z.object({ url: z.string().min(1).max(2048) })

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Send a valid request.' }, { status: 400 })
  }
  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Paste a website link to continue.' }, { status: 400 })

  try {
    await cleanupTempImages()
    const result = await generateProject({ url: parsed.data.url })
    return NextResponse.json(result)
  } catch (error) {
    if (error instanceof SiteFetchError || error instanceof AdminError) {
      return NextResponse.json({ error: error.message }, { status: 422 })
    }
    console.error('[admin/generate] unexpected failure:', error)
    return NextResponse.json({ error: 'Something went wrong while reading that site. Please try again.' }, { status: 500 })
  }
}
