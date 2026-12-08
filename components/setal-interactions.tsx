'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import type { PortfolioProject } from '@/lib/portfolio-types'
import { useEffect, useState } from 'react'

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
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const currentIndex = projects.length ? active % projects.length : 0
  const project = projects[currentIndex]
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length]
  const nextProject = projects[(currentIndex + 1) % projects.length]

  useEffect(() => {
    if (!playing || projects.length < 2) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % projects.length), 5200)
    return () => window.clearInterval(timer)
  }, [playing, projects.length])

  function step(direction: number) {
    setActive((current) => (current + direction + projects.length) % projects.length)
  }

  if (!project) return null

  return (
    <div className="showcase" role="region" aria-label="Interactive selected work showcase">
      <div className="showcase-stage" aria-live="polite" aria-atomic="true">
        <div className="showcase-gallery">
          {projects.length > 1 && <div className="showcase-panel showcase-panel-side showcase-panel-previous" aria-hidden="true"><img src={previousProject.image} alt="" /></div>}
          <div className="showcase-panel showcase-panel-current">
            <img src={project.image} alt={project.alt} />
            <a className="showcase-visit" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} live website`}><ArrowUpRight aria-hidden="true" /></a>
          </div>
          {projects.length > 1 && <div className="showcase-panel showcase-panel-side showcase-panel-next" aria-hidden="true"><img src={nextProject.image} alt="" /></div>}
        </div>
        <div className="showcase-caption">
          <div><p className="eyebrow">{project.category} · {project.year}</p><h3>{project.name}</h3><p>{project.description}</p></div>
          <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Live preview <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="showcase-controls">
        <div className="showcase-dots" role="group" aria-label="Choose a project">
          {projects.map((item, index) => <button key={item.slug} type="button" className={index === currentIndex ? 'showcase-dot active' : 'showcase-dot'} aria-label={`Show ${item.name}`} aria-pressed={index === currentIndex} onClick={() => setActive(index)}><span className="sr-only">{item.name}</span></button>)}
        </div>
        <div className="showcase-control-buttons">
          <button className="play-control" type="button" aria-label={playing ? 'Pause showcase' : 'Play showcase'} aria-pressed={playing} onClick={() => setPlaying((value) => !value)}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}<span>{playing ? 'Pause' : 'Play'} showcase</span></button>
          <button className="round-control" type="button" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button className="round-control" type="button" aria-label="Next project" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
    </div>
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
