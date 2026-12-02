import type { Metadata } from 'next'
import SitePage from '@/components/site-pages'

export const metadata: Metadata = { title: 'Capabilities — SETAL Studio', description: 'Brand identity, digital experiences, interactive design and digital products from SETAL Studio.' }

export default function ServicesPage() { return <SitePage page="services" /> }
