import type { Metadata } from 'next'
import SitePage from '@/components/site-pages'

export const metadata: Metadata = { title: 'The Studio — SETAL Studio', description: 'Meet SETAL Studio, an independent creative studio based in Lagos and working everywhere.' }

export default function StudioPage() { return <SitePage page="studio" /> }
