import type { Metadata } from 'next'
import AdminConsole from '@/components/admin-console'
import { listAdminProjects } from '@/lib/admin-projects'
import './admin.css'

export const metadata: Metadata = {
  title: 'Project Admin — SETAL Studio',
  description: 'Add, edit, reorder and remove the websites in the SETAL Studio portfolio.',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'
export default async function AdminPage() {
  const projects = await listAdminProjects()

  return (
    <AdminConsole
      projects={projects.map(({ slug, name, url, image, category, type, discipline, year, description, alt, order }) => ({
        slug,
        name,
        url,
        image,
        category,
        type,
        discipline,
        year,
        description,
        alt,
        order,
      }))}
    />
  )
}
