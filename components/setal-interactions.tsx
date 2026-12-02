'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'

const projects = [
  { name: 'OJB Architects', category: 'WEBSITE / ARCHITECTURE', description: 'Architecture shaped around people and place', year: '2026', image: '/setal/ojb-architects-residence.webp', alt: 'Two-storey cream OJB Architects residence with landscaped grounds', url: 'https://ojbarchitects.pages.dev/', style: 'project-ojb' },
  { name: 'Barkyard Spot', category: 'WEBSITE / LIFESTYLE', description: 'A standout lounge experience', year: '2025', image: '/setal/barkyard.png', alt: 'Barkyard Spot website project artwork', url: 'https://barkyardspot.lovable.app/', style: 'project-barkyard' },
  { name: 'Climax Club', category: 'WEBSITE / LIFESTYLE', description: 'A private members experience', year: '2025', image: '/setal/climax-club.png', alt: 'Climax Club website project artwork', url: 'https://climaxclub-zdvqacav.manus.space/', style: 'project-climax' },
  { name: 'Westfield Business School', category: 'WEBSITE / EDUCATION', description: 'Educating Principled Leaders', year: '2026', image: '/setal/westfield.jpg', alt: 'Westfield Business School website project artwork', url: 'https://westfield.lovable.app/', style: 'project-westfield' },
  { name: 'NBTI Journal', category: 'WEBSITE / BLOG', description: "Field notes from Nigeria's incubation network", year: '2026', image: '/setal/nbti-journal.jpg', alt: 'NBTI Journal website project artwork', url: 'https://nbtiblog.lovable.app/', style: 'project-nbti' },
  { name: 'Technology Incubation Centre Lagos', category: 'WEBSITE / INNOVATION', description: 'Innovate. Connect. Grow.', year: '2026', image: '/setal/tic-lagos.png', alt: 'Technology Incubation Centre Lagos website project artwork', url: 'https://technologyincubationcenter.lovable.app/', style: 'project-tic' },
  { name: 'SETAL Studio', category: 'WEBSITE / STUDIO', description: 'A digital home for the studio', year: '2026', image: '/setal/hero.jpg', alt: 'Iridescent liquid-metal artwork from the SETAL Studio website', url: 'https://setalstudio.pages.dev/', style: 'project-setal' },
]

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

export function ProjectShowcase() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const project = projects[active]

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % projects.length), 5200)
    return () => window.clearInterval(timer)
  }, [playing])

  function step(direction: number) {
    setActive((current) => (current + direction + projects.length) % projects.length)
  }

  return (
    <div className="showcase" aria-label="Interactive selected work showcase">
      <div className="showcase-stage" aria-live="polite" aria-atomic="true">
        <div className={`showcase-image ${project.style}`}>
          {project.image ? <img src={project.image} alt={project.alt} /> : <div className="showcase-fallback" aria-label={project.alt}><span>OJB</span><i>ARCHITECTS</i><small>DESIGNING A BETTER TOMORROW</small></div>}
          <span className="showcase-index">{String(active + 1).padStart(2, '0')} <i>/ {String(projects.length).padStart(2, '0')}</i></span>
          <a className="showcase-visit" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} live website`}><ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="showcase-caption">
          <div><p className="eyebrow">{project.category} · {project.year}</p><h3>{project.name}</h3><p>{project.description}</p></div>
          <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Live preview <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="showcase-controls">
        <div className="showcase-dots" role="group" aria-label="Choose a project">
          {projects.map((item, index) => <button key={item.name} type="button" className={index === active ? 'showcase-dot active' : 'showcase-dot'} aria-label={`Show ${item.name}`} aria-pressed={index === active} onClick={() => setActive(index)}><span className="sr-only">{item.name}</span></button>)}
        </div>
        <div className="showcase-control-buttons">
          <button className="play-control" type="button" aria-pressed={playing} onClick={() => setPlaying((value) => !value)}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}<span>{playing ? 'Pause' : 'Play'} showcase</span></button>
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
