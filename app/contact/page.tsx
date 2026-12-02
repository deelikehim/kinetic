import type { Metadata } from 'next'
import SitePage from '@/components/site-pages'

export const metadata: Metadata = { title: 'Start a Project — SETAL Studio', description: 'Tell SETAL Studio about your project. We partner with ambitious brands across the world.' }

export default function ContactPage() { return <SitePage page="contact" /> }
