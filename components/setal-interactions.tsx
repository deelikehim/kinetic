'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { PortfolioProject } from '@/lib/portfolio-types'
import { useEffect, useRef, useState } from 'react'

const phases = [
  { number: '00', name: 'Discovery', description: 'Two weeks immersed in your business, customers, and category. Strategy before pixels.' },
  { number: '01', name: 'Narrative', description: 'We define the story before we draw a single thing. Positioning, voice, and visual hypothesis.' },
  { number: '02', name: 'Direction', description: 'Three distinct art-directed routes. We present, debate, and converge with you in the room.' },
  { number: '03', name: 'Design', description: 'High-fidelity design across every breakpoint and state. Iteration measured in days, not weeks.' },
  { number: '04', name: 'Engineering', description: 'Bespoke development with motion, performance, and accessibility baked in from the first commit.' },
  { number: '05', name: 'Launch', description: 'Coordinated launch, press kit, social rollout. Then six months of post-launch partnership.' },
]

const testimonials = [
  { quote: 'SETAL operates at a level I have rarely encountered. The launch site quintupled our qualified inbound within six weeks of going live.', name: 'Léa Marchetti', role: 'FOUNDER, AETERNA HOROLOGY', avatar: '/setal/avatar-1.jpg' },
  { quote: 'They treat your brand like it’s their own. Every detail considered, every conversation sharpening the work. The result speaks for itself.', name: 'Hideo Tanaka', role: 'CHIEF CREATIVE, VESTA GROUP', avatar: '/setal/avatar-2.jpg' },
  { quote: 'I have hired the most expensive studios in New York and London. Nothing has come close to the craft and care of SETAL.', name: 'Camille Dubois', role: 'CMO, MAISON ELIXIR', avatar: '/setal/avatar-3.jpg' },
]

export function ProjectShowcase({ projects }: { projects: PortfolioProject[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track || projects.length < 2 || window.matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      const next = (activeRef.current + 1) % projects.length
      activeRef.current = next
      track.children[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    }, 5200)

    return () => window.clearInterval(timer)
  }, [projects.length])

  if (!projects.length) return null

  return (
    <section className="showcase" role="region" aria-label="Selected work previews">
      <div
        className="showcase-gallery"
        ref={trackRef}
        tabIndex={0}
        aria-label="Project previews; scroll or use the arrow keys to browse"
        onWheel={(event) => {
          if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
          event.preventDefault()
          const next = Math.max(0, Math.min(projects.length - 1, activeRef.current + Math.sign(event.deltaY)))
          trackRef.current?.children[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          const direction = event.key === 'ArrowRight' ? 1 : -1
          const next = Math.max(0, Math.min(projects.length - 1, activeRef.current + direction))
          trackRef.current?.children[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
        }}
        onScroll={(event) => {
          const track = event.currentTarget
          const trackBounds = track.getBoundingClientRect()
          const index = Array.from(track.children).reduce((closest, child, childIndex, cards) => {
            const distance = Math.abs(child.getBoundingClientRect().left - trackBounds.left)
            return distance < Math.abs(cards[closest].getBoundingClientRect().left - trackBounds.left) ? childIndex : closest
          }, 0)
          activeRef.current = index
        }}
      >
        {projects.map((project, index) => (
          <article className="showcase-panel" key={project.slug} aria-label={`${index + 1} of ${projects.length}: ${project.name}`}>
            <img src={project.image} alt={project.alt} loading={index === 0 ? 'eager' : 'lazy'} />
            <div className="showcase-caption">
              <div>
                <p className="eyebrow">{project.category} · {project.year}</p>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
              </div>
              <a className="showcase-visit" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} live website`}><ArrowUpRight aria-hidden="true" /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ProcessTimeline() {
  const [active, setActive] = useState(0)
  const phase = phases[active]

  return (
    <div className="process-timeline">
      <div className="timeline-rail" role="group" aria-label="Choose a phase in the SETAL process">
        {phases.map((item, index) => <button className={index === active ? 'phase-button active' : 'phase-button'} type="button" key={item.number} aria-pressed={index === active} onClick={() => setActive(index)}>
          <span className="phase-number">{item.number}</span><span className="phase-name">{item.name}</span><span className="phase-marker" aria-hidden="true" />
        </button>)}
      </div>
      <article className="phase-detail" aria-live="polite" aria-atomic="true">
        <p className="eyebrow">PHASE {phase.number} <span>·</span> SIXTEEN WEEKS, ONE CONVICTION</p>
        <div className="phase-detail-body"><h3>{phase.name}</h3><p>{phase.description}</p></div>
        <div className="phase-pager"><span>{String(active + 1).padStart(2, '0')} <i>/ 06</i></span><div><button type="button" aria-label="Previous phase" onClick={() => setActive((active + phases.length - 1) % phases.length)}><ArrowLeft aria-hidden="true" /></button><button type="button" aria-label="Next phase" onClick={() => setActive((active + 1) % phases.length)}><ArrowRight aria-hidden="true" /></button></div></div>
      </article>
    </div>
  )
}

export function TestimonialSlider() {
  const [active, setActive] = useState(0)
  const testimonial = testimonials[active]

  return (
    <div className="testimonial-slider">
      <blockquote className="testimonial-card" aria-live="polite" aria-atomic="true">
        <span className="quote-mark" aria-hidden="true">“</span>
        <p className="testimonial-quote">“{testimonial.quote}”</p>
        <footer className="testimonial-author"><img src={testimonial.avatar} alt={testimonial.name} loading="lazy" /><span><strong>{testimonial.name}</strong><small>{testimonial.role}</small></span></footer>
      </blockquote>
      <div className="testimonial-controls" role="group" aria-label="Choose a testimonial">
        <span className="testimonial-count">0{active + 1} <i>/ 03</i></span>
        <div>{testimonials.map((item, index) => <button key={item.name} type="button" className={active === index ? 'testimonial-dot active' : 'testimonial-dot'} aria-label={`Testimonial ${index + 1}: ${item.name}`} aria-pressed={active === index} onClick={() => setActive(index)} />)}</div>
        <button className="round-control" type="button" aria-label="Next testimonial" onClick={() => setActive((active + 1) % testimonials.length)}><ArrowRight aria-hidden="true" /></button>
      </div>
    </div>
  )
}
