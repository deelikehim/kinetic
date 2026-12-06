'use client'

import { ArrowDown, ArrowUpRight, Asterisk, Menu, X } from 'lucide-react'
import { ProcessTimeline, ProjectShowcase, TestimonialSlider } from '@/components/setal-interactions'
import StudioMotion from '@/components/studio-motion'

const navigation = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Studio', href: '/studio' },
  { label: 'Contact', href: '/contact' },
]

const mobileNavigation = [
  { label: 'Index', href: '#index' },
  ...navigation,
]

export default function StudioExperience() {
  return (
    <main className="studio-shell" id="index">
      <StudioMotion />
      <header className="topbar">
        <a className="brand-lockup" href="#index" aria-label="SETAL Studio, home">
          <span className="brand-mark">S</span>
          <span className="brand-word">SETAL<span className="brand-period">.</span></span>
          <span className="brand-caption">STUDIO — EST. 2026</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-index" href="#index" aria-current="page">Index</a>
          <details className="nav-dropdown">
            <summary>Explore <span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown-panel">
              <a href="#selected-work" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Selected work <ArrowUpRight aria-hidden="true" /></a>
              <a href="#process" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Our process <ArrowUpRight aria-hidden="true" /></a>
              <a href="/work" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Full work index <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </details>
          {navigation.filter((item) => item.label !== 'Work').map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="header-cta" data-magnetic href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></a>
        <details className="mobile-menu">
          <summary aria-label="Toggle navigation"><Menu className="mobile-menu-open" aria-hidden="true" /><X className="mobile-menu-close" aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            {mobileNavigation.map((item, index) => <a key={item.href} href={item.href} onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}><span className="mobile-menu-number">0{index + 1}</span><span>{item.label}</span></a>)}
            <a className="mobile-menu-cta" href="/contact" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Start a project <ArrowUpRight aria-hidden="true" /></a>
          </nav>
        </details>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true"><img src="/setal/studio-hero-blue.png" alt="" fetchPriority="high" /></div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="live-dot" /> INDEPENDENT STUDIO · LAGOS, NIGERIA</div>
          <h1 id="hero-title">We make<br /><em>digital</em> feel<br />different.</h1>
          <p className="hero-description">An independent creative studio from Lagos, shaping distinctive identities, digital experiences and the moments people remember.</p>
          <div className="hero-actions">
            <a className="button button-yellow" href="#selected-work">Explore our work <ArrowDown aria-hidden="true" /></a>
            <a className="hero-email" href="/services">What we do <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>INDEX / 2026</span></div>
        <Asterisk className="hero-asterisk" aria-hidden="true" />
      </section>

      <div className="expertise-marquee" aria-label="Our capabilities">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((copy) => <div className="marquee-set" aria-hidden={copy > 0} key={copy}>
            {[
              { label: 'Stories in motion', style: 'display' },
              { label: 'Ideas made tangible', style: 'script' },
              { label: 'Brands with character', style: 'sans' },
              { label: 'Digital craft, considered', style: 'display' },
            ].map(({ label, style }) => <span className={`marquee-phrase marquee-phrase-${style}`} key={label}>{label}<i aria-hidden="true"><Asterisk /></i></span>)}
          </div>)}
        </div>
      </div>

      <section className="work-section section-wrap" id="selected-work" aria-labelledby="work-title">
        <div className="section-heading">
          <div><p className="eyebrow">[ 01 ] SELECTED WORK</p><h2 id="work-title">Every project<br />is a small<br /><em>monument.</em></h2></div>
          <p className="section-intro">Selected work across identity, web, and interactive. Pick a project, take it for a spin, and visit the work in its natural habitat.</p>
        </div>
        <ProjectShowcase />
      </section>

      <section className="method-section" id="process" aria-labelledby="method-title">
        <div className="section-wrap">
          <div className="section-heading method-heading">
            <div><p className="eyebrow">[ 02 ] METHOD</p><h2 id="method-title">A practice,<br />not a <em>process.</em></h2></div>
            <p className="section-intro">Six phases. Sixteen weeks. One conviction: the brands that endure are the ones designed slowly, deliberately, and at the absolute edge of craft.</p>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      <section className="client-section section-wrap" aria-label="Selected clients">
        <p className="eyebrow">[ 03 ] IN CONFIDENCE</p>
        <div className="client-list">
          {['OJB ARCHITECTS', 'BARKYARD SPOT', 'CLIMAX CLUB', 'WESTFIELD', 'NBTI JOURNAL', 'TIC LAGOS'].map((client, index) => <span key={client}>{client}{index < 5 && <i aria-hidden="true">✳</i>}</span>)}
        </div>
      </section>

      <section className="testimonial-section section-wrap" aria-labelledby="testimonial-title">
        <div className="testimonial-top"><p className="eyebrow">[ 04 ] ON THE RECORD</p><h2 id="testimonial-title">Good company.<br /><em>Good words.</em></h2></div>
        <TestimonialSlider />
      </section>

      <section className="awards-section section-wrap" id="awards" aria-labelledby="awards-title">
        <div className="awards-heading"><div><p className="eyebrow">STILL CHASING THE CRAFT</p><h2 id="awards-title">Awards we are<br /><em>pursuing.</em></h2></div><p><strong>05</strong><span>/ UPCOMING</span></p></div>
        <div className="award-list">
          {[
            ['2026', 'Awwwards Site of the Day', 'Awwwards'],
            ['2026', 'CSS Design Awards — Best UI/UX', 'CSS Design Awards'],
            ['2026', 'The FWA — Site of the Day', 'The FWA'],
            ['2027', 'Webby Awards — Best Visual Design', 'The Webby Awards'],
            ['2027', 'Cannes Lions — Digital Craft', 'Cannes Lions'],
          ].map(([year, title, organization]) => <div className="award-row" key={title}><span>{year}</span><h3>{title}</h3><span>{organization}</span><span className="award-status">IN PURSUIT</span></div>)}
        </div>
      </section>

      <section className="studio-section" id="studio" aria-labelledby="studio-title">
        <div className="studio-copy">
          <p className="eyebrow">[ 05 ] THE STUDIO</p>
          <h2 id="studio-title">Designed by hand.<br /><em>Engineered with intent.</em></h2>
          <p className="studio-lede">SETAL is a deliberately small studio. We take on twelve projects a year—never more. Every engagement involves the founder directly, from the first sketch to the final pixel that ships.</p>
          <blockquote>“The web has become a sea of sameness. Identical hero sections, identical fonts, identical promises. We exist to design the exceptions.”<cite>SETAL MANIFESTO / 01</cite></blockquote>
          <p className="studio-origin">Founded in Lagos with a single conviction: that the most valuable brands of the next decade would be the ones that look and feel like nothing else. Today the studio operates from Lagos and Ekpoma, with a Manchester (UK) office opening soon—serving clients across five continents.</p>
          <a className="text-link" href="#contact">Meet the studio <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="studio-mark" aria-hidden="true"><span>SETAL</span><i>Studio</i><small>INDEPENDENT BY NATURE<br />CURIOUS BY DESIGN</small></div>
      </section>

      <section className="home-next-step" aria-label="Explore the studio">
        <a href="/services"><span>01 / CAPABILITIES</span><strong>See what we make</strong><ArrowUpRight aria-hidden="true" /></a>
        <a href="/contact"><span>02 / YOUR PROJECT</span><strong>Tell us what you imagine</strong><ArrowUpRight aria-hidden="true" /></a>
      </section>

      <section className="closing-cta" aria-label="Start a project"><Asterisk className="closing-spark" aria-hidden="true" /><p>SMALL STUDIO. OPEN POSSIBILITIES.</p><h2>Good work starts<br /><em>with a conversation.</em></h2><a data-magnetic href="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></a></section>

      <footer className="footer">
        <a className="footer-brand" href="#index"><span>SETAL<span className="brand-period">.</span></span><i>Studio</i></a>
        <div className="footer-nav"><a href="#selected-work">Work</a><a href="#process">Process</a><a href="/services">Services</a><a href="/studio">Studio</a><a href="/contact">Contact</a></div>
        <p>© {new Date().getFullYear()} SETAL STUDIO<br />HEADQUARTERED IN LAGOS · SERVING THE WORLD</p>
      </footer>
    </main>
  )
}
