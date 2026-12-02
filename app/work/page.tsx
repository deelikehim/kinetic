import type { Metadata } from 'next'
import SitePage from '@/components/site-pages'

export const metadata: Metadata = { title: 'Selected Work — SETAL Studio', description: 'Explore brand identities, websites and digital experiences made with SETAL Studio.' }

export default function WorkPage() { return <SitePage page="work" /> }
