'use client'

import { useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, X } from 'lucide-react'

const projects = [
  { year: '2025', number: '01', title: 'Afterglow', type: 'ART DIRECTION · CAMPAIGN', image: '/work/afterglow.png', alt: 'Sculptural amber and cobalt glass objects in bright studio light', color: 'blue', client: 'A softer kind of electricity.', description: 'A tactile world for a new generation of objects. We built a visual language around light, color, and the little things that catch your eye.' },
  { year: '2025', number: '02', title: 'Field Notes', type: 'IDENTITY · PACKAGING', image: '/work/field-notes.png', alt: 'Botanical packaging nestled between citrus and green leaves', color: 'yellow', client: 'Good things, grown slowly.', description: 'Identity and packaging for a thoughtful daily ritual, rooted in the garden and designed to feel at home on your shelf.' },
  { year: '2024', number: '03', title: 'Sunday People', type: 'CAMPAIGN · EDITORIAL', image: '/work/sunday.png', alt: 'A dancer in a bright yellow scarf against a warm studio backdrop', color: 'cream', client: 'Make a day of it.', description: 'A joyful invitation to get out, get together, and let the afternoon take its time. Campaign imagery and editorial direction.' },
  { year: '2024', number: '04', title: 'Soft Service', type: 'BRAND IDENTITY · DIGITAL', image: '/work/afterglow.png', alt: 'Colorful glass forms photographed in cobalt and amber', color: 'blue', client: 'Care, with a little character.', description: 'A friendly identity system for modern hospitality, bringing warmth and a wink to every guest touchpoint.' },
  { year: '2023', number: '05', title: 'Day Trip', type: 'IDENTITY · ART DIRECTION', image: '/work/sunday.png', alt: 'Colorful fashion campaign portrait in studio', color: 'yellow', client: 'Somewhere, just for the day.', description: 'A travel club brand made for curious weekends. A flexible identity that finds the fun in taking the scenic route.' },
  { year: '2023', number: '06', title: 'Good Form', type: 'CAMPAIGN · PRINT', image: '/work/field-notes.png', alt: 'Sunlit botanical still life with tactile packaging', color: 'cream', client: 'Everyday, made special.', description: 'Print and campaign work celebrating the rituals and details that make an ordinary day feel considered.' },
]

const years = ['2025', '2024', '2023']

export default function StudioExperience() {
  const [year, setYear] = useState('2025')
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null)
  const shown = useMemo(() => projects.filter((project) => project.year === year), [year])

  return (
    <main className="studio-shell">
      <header className="topbar">
        <a className="brand-lockup" href="#home" aria-label="Setal Studio home"><span>SETAL</span><i>Studio</i></a>
        <span className="topbar-note">INDEPENDENT CREATIVE PRACTICE<br />PORTLAND · WORKING EVERYWHERE</span>
        <a className="contact-link" href="mailto:hello@setal.studio">LET&apos;S TALK <ArrowUpRight aria-hidden="true" /></a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-stamp"><Asterisk aria-hidden="true" /><span>IDEAS WITH<br />A POINT OF VIEW</span></div>
        <h1 id="hero-title">A little bit<br /><span>of everything.</span></h1>
        <div className="hero-bottom"><p>Independent by nature.<br />Curious by design.</p><a href="#selected-work" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown aria-hidden="true" /></a><p className="hero-right">BRANDING, CAMPAIGNS<br />& GOOD IDEAS</p></div>
        <div className="hero-spark" aria-hidden="true">✳</div>
      </section>

      <section className="work-section" id="selected-work" aria-labelledby="work-heading">
        <div className="section-heading"><div><p className="eyebrow">A FEW THINGS I&apos;VE MADE</p><h2 id="work-heading">Selected <em>work</em></h2></div><p className="work-intro">Good work should make you<br />feel something. Here&apos;s a start.</p></div>
        <div className="timeline" aria-label="Filter projects by year"><span className="timeline-label">THE ARCHIVE</span><div className="year-switcher">{years.map((item) => <button key={item} type="button" className={year === item ? 'year-button active' : 'year-button'} aria-pressed={year === item} onClick={() => setYear(item)}>{item}<span className="year-dot" /></button>)}</div><span className="project-count">0{shown.length} PROJECTS</span></div>
        <div className="project-grid" key={year}>{shown.map((project) => <button className={`project-card card-${project.color}`} type="button" key={project.number} onClick={() => setSelected(project)} aria-label={`View ${project.title} project`}><span className="project-art"><img src={project.image} alt={project.alt} /><span className="project-index">{project.number} / 06</span><span className="project-open"><ArrowUpRight aria-hidden="true" /></span></span><span className="project-meta"><span><span className="project-title">{project.title}</span><span className="project-type">{project.type}</span></span><span className="project-year">{project.year}</span></span></button>)}</div>
      </section>

      <section className="about-band" aria-labelledby="about-heading"><span className="about-sun" aria-hidden="true">✳</span><div className="about-copy"><p className="eyebrow">SMALL STUDIO. BIG FEELINGS.</p><h2 id="about-heading">Good things<br />happen when<br /><em>we make them.</em></h2><p className="about-body">Setal is an independent creative studio for people with something to say. Thoughtful identities, vivid campaigns, and ideas that stay with you.</p><a href="mailto:hello@setal.studio" className="about-link">HAVE A GOOD ONE IN MIND? <ArrowUpRight aria-hidden="true" /></a></div><div className="about-aside"><span className="aside-word">SETAL<br /><i>Studio</i></span><span className="aside-caption">INDEPENDENT CREATIVE STUDIO<br />EST. WITH CURIOSITY</span></div></section>

      <footer className="footer"><a className="footer-brand" href="#home">SETAL <i>Studio</i></a><span>© 2025 SETAL STUDIO · MADE WITH INTENTION</span><a href="mailto:hello@setal.studio">SAY HELLO <ArrowUpRight aria-hidden="true" /></a></footer>

      {selected && <div className="project-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="dialog-close" type="button" aria-label="Close project details" onClick={() => setSelected(null)}><X aria-hidden="true" /></button><img src={selected.image} alt={selected.alt} /><div className="dialog-copy"><p className="eyebrow">{selected.year} · {selected.type}</p><h2 id="dialog-title">{selected.title}</h2><p className="dialog-client">{selected.client}</p><p>{selected.description}</p><div className="dialog-nav"><button type="button" onClick={() => setSelected(projects[(projects.indexOf(selected) + projects.length - 1) % projects.length])}><ArrowLeft aria-hidden="true" /> PREVIOUS</button><button type="button" onClick={() => setSelected(projects[(projects.indexOf(selected) + 1) % projects.length])}>NEXT <ArrowRight aria-hidden="true" /></button></div></div></section></div>}
    </main>
  )
}
