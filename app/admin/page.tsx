import type { Metadata } from 'next'
import AdminConsole from '@/components/admin-console'
import { listAdminProjects } from '@/lib/admin-projects'
import { getProjects } from '@/lib/cms'
import './admin.css'

export const metadata: Metadata = {
  title: 'Project Admin — SETAL Studio',
  description: 'Add a finished website to the SETAL Studio portfolio.',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const [projects, added] = await Promise.all([getProjects(), listAdminProjects()])

  return (
    <AdminConsole
      publishedCount={projects.length}
      projects={added.map(({ slug, name, url, image, category }) => ({ slug, name, url, image, category }))}
    />
  )
}
