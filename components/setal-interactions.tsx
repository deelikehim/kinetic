'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import type { PortfolioProject } from '@/lib/portfolio-types'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'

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

const cardPresets = [
  { shift: 0, scale: 1, tilt: 0, drop: 0, dim: 1, opacity: 1 },
  { shift: 66, scale: 0.84, tilt: 2.5, drop: 8, dim: 0.78, opacity: 0.95 },
  { shift: 112, scale: 0.72, tilt: 5, drop: 14, dim: 0.6, opacity: 0.6 },
  { shift: 144, scale: 0.64, tilt: 7, drop: 18, dim: 0.45, opacity: 0.25 },
]

function relativeOffset(index: number, active: number, count: number) {
  const half = Math.floor(count / 2)
  return ((index - active + count + half) % count) - half
}

function cardStyle(offset: number): CSSProperties {
  const distance = Math.abs(offset)
  const preset = cardPresets[Math.min(distance, cardPresets.length - 1)]
  const direction = Math.sign(offset)
  return {
    '--shift': `${direction * preset.shift}%`,
    '--drop': `${preset.drop}%`,
    '--scale': preset.scale,
    '--tilt': `${direction * preset.tilt}deg`,
    '--dim': preset.dim,
    zIndex: 10 - Math.min(distance, 9),
    opacity: distance >= 4 ? 0 : offset === 0 ? 1 : preset.opacity,
    pointerEvents: distance >= 4 ? 'none' : undefined,
  } as CSSProperties
}

export function ProjectShowcase({ projects }: { projects: PortfolioProject[] }) {
  const count = projects.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null)
  const current = count ? ((active % count) + count) % count : 0

  const step = useCallback((direction: number) => {
    if (!count) return
    setPaused(true)
    setActive((value) => ((value % count) + direction + count) % count)
  }, [count])

  const select = useCallback((index: number) => {
    if (!count) return
    setPaused(true)
    setActive(((index % count) + count) % count)
  }, [count])

  useEffect(() => {
    if (paused || count < 2) return
    const viewport = viewportRef.current
    if (!viewport || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let inView = false
    const observer = new IntersectionObserver(
      ([entry]) => { inView = entry.isIntersecting && entry.intersectionRatio >= 0.6 },
      { threshold: [0, 0.6] },
    )
    observer.observe(viewport)

    const timer = window.setInterval(() => {
      if (!inView) return
      setActive((value) => (value + 1) % count)
    }, 5200)

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [paused, count])

  if (!count) return null

  return (
    <section className="showcase" role="region" aria-label="Selected work previews">
      <div className="showcase-deck">
        <div className="showcase-frame">
          <div
            className="showcase-viewport"
            ref={viewportRef}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Project cards. Use the left and right arrow keys to browse."
            onKeyDown={(event) => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
              event.preventDefault()
              step(event.key === 'ArrowRight' ? 1 : -1)
            }}
            onPointerDown={(event) => {
              swipeStartRef.current = { x: event.clientX, y: event.clientY }
              setPaused(true)
            }}
            onPointerUp={(event) => {
              const start = swipeStartRef.current
              swipeStartRef.current = null
              if (!start) return
              const deltaX = event.clientX - start.x
              const deltaY = event.clientY - start.y
              if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return
              step(deltaX < 0 ? 1 : -1)
            }}
            onPointerLeave={() => { swipeStartRef.current = null }}
            onPointerCancel={() => { swipeStartRef.current = null }}
          >
            {projects.map((project, index) => {
              const offset = relativeOffset(index, current, count)
              const isActive = offset === 0
              const hidden = Math.abs(offset) >= 4
              return (
                <article
                  key={project.slug}
                  className={isActive ? 'showcase-card is-active' : 'showcase-card'}
                  style={cardStyle(offset)}
                  aria-hidden={isActive ? undefined : true}
                  aria-label={isActive ? `${current + 1} of ${count}: ${project.name}` : undefined}
                  onClick={isActive || hidden ? undefined : () => select(index)}
                >
                  {project.image ? (
                    <img src={project.image} alt={isActive ? project.alt : ''} loading={Math.abs(offset) <= 2 ? 'eager' : 'lazy'} draggable={false} />
                  ) : (
                    <div className="showcase-card-fallback" aria-hidden="true">
                      <span>{project.category}</span>
                      <strong>{project.name}</strong>
                    </div>
                  )}
                  <div className="showcase-card-caption">
                    <div>
                      <p className="eyebrow">{project.category} · {project.year}</p>
                      <h2>{project.name}</h2>
                      <p>{project.description}</p>
                    </div>
                    <a className="showcase-visit" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} live website`} tabIndex={isActive ? 0 : -1} onClick={(event) => { if (!isActive) event.preventDefault() }}><ArrowUpRight aria-hidden="true" /></a>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="showcase-footer">
            <button className="play-control" type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
            <div className="showcase-dots" role="group" aria-label="Choose a project">
              {projects.map((project, index) => (
                <button
                  key={project.slug}
                  className={index === current ? 'showcase-dot active' : 'showcase-dot'}
                  type="button"
                  aria-label={`Show project ${index + 1}: ${project.name}`}
                  aria-current={index === current ? 'true' : undefined}
                  onClick={() => select(index)}
                />
              ))}
            </div>
            <div className="showcase-paging">
              <button className="round-control" type="button" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
              <button className="round-control" type="button" aria-label="Next project" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
            </div>
          </div>
        </div>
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
