import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
import type { PortfolioProject } from '@/lib/portfolio-types'

const cms = createCms({ config })

export async function getProjects(): Promise<PortfolioProject[]> {
  const entries = await cms.getEntries('projects')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      slug: entry.slug,
      name: entry.title,
      category: entry.data.category,
      type: entry.data.type,
      discipline: entry.data.discipline,
      description: entry.data.description,
      year: entry.data.year,
      image: entry.data.image,
      alt: entry.data.alt,
      url: entry.data.url,
      order: entry.data.order,
    }))
    .sort((first, second) => first.order - second.order)
}
