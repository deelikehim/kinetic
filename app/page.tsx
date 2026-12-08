import StudioExperience from '@/components/studio-experience'
import { getProjects } from '@/lib/cms'

export default async function Page() {
  const projects = await getProjects()
  return <StudioExperience projects={projects} />
}
