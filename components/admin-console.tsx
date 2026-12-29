'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, CircleAlert, CircleCheck, Link2, LoaderCircle, Sparkles, Trash2 } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'

type DraftFields = {
  title: string
  description: string
  category: string
  type: string
  discipline: string
  year: string
  alt: string
}

type Draft = {
  url: string
  pageTitle: string
  siteName: string
  image: { token: string; previewPath: string } | null
  fields: DraftFields
}

export type AdminProjectItem = {
  slug: string
  name: string
  url: string
  image: string
  category: string
}

const DISCIPLINE_OPTIONS = [
  { value: 'digital', label: 'Digital' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'education', label: 'Education' },
  { value: 'innovation', label: 'Innovation' },
  { value: 'studio', label: 'Studio' },
]

function hostnameOf(value: string): string {
  try {
    return new URL(value).hostname.replace(/^www\./, '')
  } catch {
    return value
  }
}

function initialsOf(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')
}

export default function AdminConsole({ projects, publishedCount }: { projects: AdminProjectItem[]; publishedCount: number }) {
  const router = useRouter()
  const resultRef = useRef<HTMLElement>(null)
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState<'idle' | 'generating' | 'publishing'>('idle')
  const [removingSlug, setRemovingSlug] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [fields, setFields] = useState<DraftFields | null>(null)

  function updateField(key: keyof DraftFields, value: string) {
    setFields((current) => (current ? { ...current, [key]: value } : current))
  }

  function discardDraft() {
    setDraft(null)
    setFields(null)
  }

  async function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const link = url.trim()
    if (!link || busy !== 'idle') return
    setBusy('generating')
    setError(null)
    setNotice(null)
    setDraft(null)
    setFields(null)
    try {
      const response = await fetch('/api/admin/generate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url: link }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.fields) throw new Error(data?.error || 'Could not read that site. Please try again.')
      setDraft({
        url: data.url,
        pageTitle: data.pageTitle ?? '',
        siteName: data.siteName ?? '',
        image: data.image ?? null,
        fields: data.fields,
      })
      setFields({ ...data.fields })
      setUrl('')
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong while reading that site.')
    } finally {
      setBusy('idle')
    }
  }

  async function handlePublish() {
    if (!draft || !fields || busy !== 'idle') return
    setBusy('publishing')
    setError(null)
    setNotice(null)
    try {
      const response = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...fields, url: draft.url, imageToken: draft.image?.token ?? null }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok) throw new Error(data?.error || 'The project could not be saved. Please try again.')
      setNotice(`${data?.project?.name ?? fields.title} is live on the homepage showcase and work index.`)
      setDraft(null)
      setFields(null)
      router.refresh()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The project could not be saved. Please try again.')
    } finally {
      setBusy('idle')
    }
  }

  async function handleRemove(project: AdminProjectItem) {
    if (removingSlug) return
    if (!window.confirm(`Remove ${project.name} from the website? Its cover image and entry will be deleted.`)) return
    setRemovingSlug(project.slug)
    setError(null)
    setNotice(null)
    try {
      const response = await fetch(`/api/admin/projects?slug=${encodeURIComponent(project.slug)}`, { method: 'DELETE' })
      const data = await response.json().catch(() => null)
      if (!response.ok) throw new Error(data?.error || 'The project could not be removed. Please try again.')
      setNotice(`${project.name} was removed from the website.`)
      router.refresh()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The project could not be removed. Please try again.')
    } finally {
      setRemovingSlug(null)
    }
  }

  const generating = busy === 'generating'
  const publishing = busy === 'publishing'

  return (
    <main className="admin-shell">
      <header className="site-header">
        <Link className="site-brand" href="/" aria-label="SETAL Studio home">
          <span className="site-brand-mark">S</span>
          <span>SETAL<span className="brand-period">.</span><small>INDEPENDENT DIGITAL STUDIO</small></span>
        </Link>
        <div className="admin-header-actions">
          <span className="admin-badge">ADMIN</span>
          <Link className="site-header-cta" href="/">View website <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </header>

      <section className="admin-hero">
        <p className="eyebrow">[ADMIN] ADD A PROJECT</p>
        <h1>Paste a link.<br /><em>It joins the work.</em></h1>
        <p className="admin-hero-copy">Drop in the live address of a website you have built. We read the page, pull in its artwork and draft the portfolio details. Once you approve them, the project appears on the homepage showcase and the work index.</p>

        <form className="admin-link-form" onSubmit={handleGenerate}>
          <label className="sr-only" htmlFor="project-url">Live website link</label>
          <div className="admin-link-field">
            <Link2 size={18} aria-hidden="true" />
            <input
              id="project-url"
              name="url"
              type="text"
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              placeholder="https://clientwebsite.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              disabled={busy !== 'idle'}
            />
          </div>
          <button type="submit" className="admin-generate" disabled={busy !== 'idle' || !url.trim()}>
            {generating ? <LoaderCircle className="admin-spin" size={16} aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />}
            {generating ? 'Reading the site…' : 'Generate project'}
          </button>
        </form>
        <p className="admin-hint">Works with any public website. Reading a site usually takes a few seconds.</p>
      </section>

      <div className="admin-page">
        <div className="admin-feed" aria-live="polite">
          {error ? (
            <p className="admin-banner admin-banner-error" role="alert">
              <CircleAlert size={16} aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : null}
          {notice ? (
            <p className="admin-banner admin-banner-ok">
              <CircleCheck size={16} aria-hidden="true" />
              <span>{notice}</span>
              <Link href="/#selected-work">See it on the site <ArrowUpRight size={13} aria-hidden="true" /></Link>
            </p>
          ) : null}
        </div>

        {draft && fields ? (
          <section className="admin-result" ref={resultRef} aria-labelledby="admin-review-title">
            <div className="admin-result-media">
              {draft.image ? (
                <img src={draft.image.previewPath} alt={fields.alt || 'Artwork pulled from the website'} />
              ) : (
                <div className="admin-result-fallback" aria-hidden="true">
                  <span>{fields.category || 'WEBSITE / DIGITAL'}</span>
                  <strong>{fields.title || 'Project name'}</strong>
                </div>
              )}
              <div className="admin-result-caption">
                <p className="eyebrow">{fields.category || 'CATEGORY'} · {fields.year || 'YEAR'}</p>
                <h2>{fields.title || 'Project title'}</h2>
                <p>{fields.description || 'Short tagline'}</p>
              </div>
            </div>

            <div className="admin-result-body">
              <p className="eyebrow">GENERATED FROM {hostnameOf(draft.url)}</p>
              <h2 id="admin-review-title">Review, then publish.</h2>
              <p className="admin-result-note">
                {draft.image
                  ? 'These details were written from the live page and its artwork was saved as the cover. Edit anything that does not feel right.'
                  : 'No usable cover image was found on the page, so the card will use a text cover. Edit anything that does not feel right.'}
              </p>

              <div className="admin-fields">
                <div className="admin-field admin-field-wide">
                  <label htmlFor="field-title">Project name</label>
                  <input id="field-title" value={fields.title} maxLength={70} onChange={(event) => updateField('title', event.target.value)} />
                </div>
                <div className="admin-field admin-field-wide">
                  <label htmlFor="field-description">Tagline</label>
                  <input id="field-description" value={fields.description} maxLength={90} onChange={(event) => updateField('description', event.target.value)} />
                </div>
                <div className="admin-field">
                  <label htmlFor="field-category">Category</label>
                  <input id="field-category" value={fields.category} maxLength={40} onChange={(event) => updateField('category', event.target.value)} />
                </div>
                <div className="admin-field">
                  <label htmlFor="field-type">Type</label>
                  <input id="field-type" value={fields.type} maxLength={50} onChange={(event) => updateField('type', event.target.value)} />
                </div>
                <div className="admin-field">
                  <label htmlFor="field-discipline">Discipline</label>
                  <select id="field-discipline" value={fields.discipline} onChange={(event) => updateField('discipline', event.target.value)}>
                    {DISCIPLINE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label htmlFor="field-year">Year</label>
                  <input id="field-year" value={fields.year} maxLength={4} inputMode="numeric" onChange={(event) => updateField('year', event.target.value)} />
                </div>
                <div className="admin-field admin-field-wide">
                  <label htmlFor="field-alt">Image description</label>
                  <input id="field-alt" value={fields.alt} maxLength={160} onChange={(event) => updateField('alt', event.target.value)} />
                </div>
              </div>

              <div className="admin-result-actions">
                <button type="button" className="admin-primary" onClick={handlePublish} disabled={busy !== 'idle'}>
                  {publishing ? <LoaderCircle className="admin-spin" size={16} aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />}
                  {publishing ? 'Publishing…' : 'Publish to website'}
                </button>
                <button type="button" className="admin-ghost" onClick={discardDraft} disabled={busy !== 'idle'}>Discard draft</button>
                <a className="admin-live-link" href={draft.url} target="_blank" rel="noreferrer">Open live site <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
            </div>
          </section>
        ) : null}

        <section className="admin-manage" aria-labelledby="admin-manage-title">
          <div className="admin-manage-head">
            <div>
              <p className="eyebrow">PUBLISHED FROM THIS PAGE</p>
              <h2 id="admin-manage-title">Added projects</h2>
            </div>
            <span>{publishedCount} project{publishedCount === 1 ? '' : 's'} live on the site</span>
          </div>

          {projects.length === 0 ? (
            <p className="admin-empty">Nothing has been added from this page yet. Projects you publish here will be listed for removal.</p>
          ) : (
            <ul className="admin-project-list">
              {projects.map((project) => (
                <li key={project.slug}>
                  <div className="admin-project-thumb">
                    {project.image ? <img src={project.image} alt="" /> : <span aria-hidden="true">{initialsOf(project.name)}</span>}
                  </div>
                  <div className="admin-project-info">
                    <strong>{project.name}</strong>
                    <a href={project.url} target="_blank" rel="noreferrer">{hostnameOf(project.url)} <ArrowUpRight size={12} aria-hidden="true" /></a>
                  </div>
                  <button
                    type="button"
                    className="admin-remove"
                    onClick={() => handleRemove(project)}
                    disabled={removingSlug === project.slug}
                    aria-label={`Remove ${project.name} from the website`}
                  >
                    {removingSlug === project.slug ? <LoaderCircle className="admin-spin" size={14} aria-hidden="true" /> : <Trash2 size={14} aria-hidden="true" />}
                    {removingSlug === project.slug ? 'Removing…' : 'Remove'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="admin-footer">
          <span>SETAL STUDIO · PROJECT ADMIN</span>
          <Link href="/">Back to website</Link>
        </footer>
      </div>
    </main>
  )
}
