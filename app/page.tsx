import { ProjectShowcase } from '@/components/setal-interactions'
import { getProjects } from '@/lib/cms'

export default async function Page() {
  const projects = await getProjects()
  return (
    <main className="portfolio-home">
      <h1 className="sr-only">Selected projects by SETAL Studio</h1>
      <ProjectShowcase projects={projects} />
    </main>
  )
}
