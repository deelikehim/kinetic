import type { Metadata } from 'next'
import SitePage from '@/components/site-pages'
import { getProjects } from '@/lib/cms'

export const metadata: Metadata = { title: 'Selected Work — SETAL Studio', description: 'Explore brand identities, websites and digital experiences made with SETAL Studio.' }

export default async function WorkPage() {
  const projects = await getProjects()
  return <SitePage page="work" projects={projects} />
}
