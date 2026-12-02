'use client'

import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { ProcessTimeline, ProjectShowcase } from '@/components/setal-interactions'
import StudioMeaning from '@/components/studio-meaning'

type PageName = 'work' | 'services' | 'studio' | 'contact'

const projects = [
  { name: 'OJB Architects', type: 'Architecture · Digital flagship', year: '2026', image: '/setal/ojb-architects-residence.webp', link: 'https://ojbarchitects.pages.dev/' },
  { name: 'Barkyard Spot', type: 'Hospitality · Brand experience', year: '2025', image: '/setal/barkyard.png', link: 'https://barkyardspot.lovable.app/' },
  { name: 'Westfield Business School', type: 'Education · Digital platform', year: '2026', image: '/setal/westfield.jpg', link: 'https://westfield.lovable.app/' },
  { name: 'NBTI Journal', type: 'Editorial · Publishing', year: '2026', image: '/setal/nbti-journal.jpg', link: 'https://nbtiblog.lovable.app/' },
  { name: 'Climax Club', type: 'Hospitality · Membership', year: '2025', image: '/setal/climax-club.png', link: 'https://climaxclub-zdvqacav.manus.space/' },
  { name: 'TIC Lagos', type: 'Innovation · Ecosystem', year: '2026', image: '/setal/tic-lagos.png', link: 'https://technologyincubationcenter.lovable.app/' },
]

const offerings = [
  { n: '01', title: 'Brand identity', text: 'Positioning, naming, visual identity and guidelines that give ambitious businesses a distinct point of view.', deliverables: 'Strategy · Identity systems · Art direction · Brand guidelines' },
  { n: '02', title: 'Digital experiences', text: 'Editorial websites and digital platforms with thoughtful information architecture, custom design and a clear purpose.', deliverables: 'UX architecture · Web design · CMS · Accessibility' },
  { n: '03', title: 'Interactive & motion', text: 'Distinctive, tactile interactions that reward curiosity and make the journey as memorable as the destination.', deliverables: 'Creative development · Motion design · 3D · Prototyping' },
  { n: '04', title: 'Digital products', text: 'Useful applications, platforms and commerce experiences, designed around the people who use them every day.', deliverables: 'Product strategy · UI systems · Engineering · Growth' },
  { n: '05', title: 'Ongoing partnership', text: 'A reliable creative and technical team for the next chapter: iteration, maintenance and new opportunities.', deliverables: 'Care plans · Optimisation · Content · Technical support' },
]

function SiteHeader() {
  const mobileNavigation = [
    { label: 'Index', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Studio', href: '/studio' },
    { label: 'Contact', href: '/contact' },
  ]

  function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.closest('details')?.removeAttribute('open')
  }

  return <header className="site-header"><Link className="site-brand" href="/" aria-label="SETAL Studio home"><span className="site-brand-mark">S</span><span>SETAL<span className="brand-period">.</span><small>INDEPENDENT DIGITAL STUDIO</small></span></Link><nav className="site-nav" aria-label="Main navigation"><Link className="site-nav-index" href="/">Index</Link><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/studio">Studio</Link><Link href="/contact">Contact</Link></nav><Link className="site-header-cta" href="/contact">Start a project <ArrowUpRight size={15} aria-hidden="true" /></Link><details className="site-mobile-menu"><summary aria-label="Toggle navigation"><Menu className="mobile-menu-open" size={22} aria-hidden="true" /><X className="mobile-menu-close" size={22} aria-hidden="true" /></summary><nav aria-label="Mobile navigation">{mobileNavigation.map((item, index) => <Link href={item.href} key={item.href} onClick={closeMobileMenu}><span className="mobile-menu-number">0{index + 1}</span><span>{item.label}</span></Link>)}<Link className="mobile-menu-cta" href="/contact" onClick={closeMobileMenu}>Start a project <ArrowUpRight aria-hidden="true" /></Link></nav></details></header>
}

function SiteFooter() {
  return <footer className="site-footer"><Link className="site-footer-logo" href="/">SETAL<span>.</span></Link><p>Independent by nature. Curious by design.</p><nav aria-label="Footer navigation"><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/studio">Studio</Link><Link href="/contact">Contact</Link></nav><span>© SETAL STUDIO · LAGOS / EVERYWHERE</span></footer>
}

function PageIntro({ number, kicker, title, italic, description }: { number: string; kicker: string; title: string; italic: string; description: string }) {
  return <section className="inner-hero"><p className="eyebrow">[{number}] {kicker}</p><h1>{title}<br /><em>{italic}</em></h1><p className="inner-hero-copy">{description}</p><span className="inner-hero-index">SETAL STUDIO · 2026</span></section>
}

function WorkPage() {
  const [filter, setFilter] = useState('All work')
  const categories = ['All work', 'Digital', 'Editorial', 'Hospitality']
  const filtered = projects.filter((project) => filter === 'All work' || (filter === 'Editorial' && project.type.includes('Editorial')) || (filter === 'Hospitality' && project.type.includes('Hospitality')) || (filter === 'Digital' && !project.type.includes('Editorial') && !project.type.includes('Hospitality')))
  return <><PageIntro number="01" kicker="SELECTED WORK" title="Made to mean" italic="something." description="A selection of collaborations built on a simple belief: the best digital work makes people feel something, then gives them a reason to act."/><section className="page-section work-index"><div className="work-index-top"><p className="eyebrow">A FEW RECENT COLLABORATIONS</p><div className="work-filters" role="group" aria-label="Filter projects">{categories.map((category) => <button type="button" key={category} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}</button>)}</div></div><div className="work-grid">{filtered.map((project, index) => <a className="work-card" key={project.name} href={project.link} target="_blank" rel="noreferrer"><div className="work-card-image"><img src={project.image} alt={`${project.name} project`} loading="lazy"/><span>{String(index + 1).padStart(2, '0')} / 06</span><i><ArrowUpRight size={19}/></i></div><div className="work-card-meta"><div><h2>{project.name}</h2><p>{project.type}</p></div><span>{project.year}</span></div></a>)}</div></section><section className="playable-work"><div><p className="eyebrow">INTERACTIVE INDEX</p><h2>Take a closer<br/><em>look around.</em></h2></div><ProjectShowcase/></section><Callout/></>
}

function ServicesPage() {
  const priceTiers = [
    { name: 'Launch', price: '₦150,000', descriptor: 'A focused landing page for a launch, campaign or clear first story.', timing: '1–2 weeks' },
    { name: 'Signature', price: '₦210,000', descriptor: 'A bespoke multi-page website, designed and built around your brand.', timing: '4–6 weeks' },
    { name: 'Platform', price: '₦300,000', descriptor: 'A digital product, dashboard or commerce experience with room to grow.', timing: 'Scoped together' },
    { name: 'Mobile', price: '₦1,150,000', descriptor: 'A cross-platform mobile product, from first release to app stores.', timing: '8–14 weeks' },
  ]

  return <><PageIntro number="02" kicker="CAPABILITIES" title="Good ideas, given" italic="their best form." description="A close-knit team for the moments when your business needs to look, feel and work differently. Strategy through launch, with senior people in the room at every step."/><section className="page-section services-index"><div className="services-side-note"><p className="eyebrow">WHAT WE BRING</p><p>Independent thinking, close collaboration, and uncompromising craft. Choose a capability or bring us a challenge that does not fit neatly into one box.</p><Link className="inline-arrow" href="/contact">Discuss a project <ArrowUpRight size={15}/></Link></div><div className="offer-list">{offerings.map((offer) => <details className="offer-row" key={offer.n}><summary><span>{offer.n}</span><h2>{offer.title}</h2><ArrowDownRight className="offer-arrow" size={20}/></summary><div><p>{offer.text}</p><small>{offer.deliverables}</small></div></details>)}</div></section><section className="services-process"><p className="eyebrow">HOW WE GET THERE</p><h2>Thoughtful from<br/><em>the first hello.</em></h2><ProcessTimeline/></section><section className="services-pricing"><div className="services-pricing-heading"><div><p className="eyebrow">A FEW WAYS TO BEGIN</p><h2>Clear scope.<br/><em>Honest pricing.</em></h2></div><p>Starting points for common engagements. Final proposals are shaped around your scope, timeline and goals.</p></div><div className="services-price-grid">{priceTiers.map((tier, index) => <article className="services-price-card" key={tier.name}><span>0{index + 1} / {tier.timing}</span><h3>{tier.name}</h3><p className="services-price">From {tier.price}</p><p>{tier.descriptor}</p><Link href="/contact">Discuss this project <ArrowUpRight size={15}/></Link></article>)}</div></section><section className="pricing-note"><p className="eyebrow">A GOOD PLACE TO START</p><h2>Honest scopes.<br/><em>No surprises.</em></h2><p>We’ll define the real challenge, align on what success looks like, then share a transparent proposal before work begins.</p><Link className="button button-yellow" href="/contact">Get a project estimate <ArrowUpRight size={15}/></Link></section><Callout/></>
}

function StudioPage() {
  return <><PageIntro number="03" kicker="THE STUDIO" title="Small by choice." italic="Big on intent." description="SETAL is an independent creative studio from Lagos, Nigeria. We bring design, technology and strategy together to help ambitious people make a lasting impression."/><StudioMeaning/><section className="studio-feature"><div className="studio-feature-image"><img src="/setal/hero.jpg" alt="Colorful liquid-metal artwork expressing SETAL Studio's experimental approach"/><span>INDEPENDENT SINCE 2019</span></div><div className="studio-feature-copy"><p className="eyebrow">A STUDIO WITH A POINT OF VIEW</p><h2>We make the<br/>exceptions.</h2><p>The internet has become a sea of sameness. We exist to make the exceptions—work with a clear idea, a human point of view and the craft to carry it through.</p><p>Founded in Lagos, SETAL works across identities, websites and interactive experiences. We partner with a deliberately small number of clients so every collaboration gets the attention it deserves.</p><Link className="inline-arrow" href="/contact">Meet us where you are <ArrowUpRight size={15}/></Link></div></section><section className="studio-principles"><p className="eyebrow">WHAT WE BELIEVE</p><div className="principle-grid"><article><span>01</span><h3>Curiosity first.</h3><p>Ask better questions before reaching for familiar answers.</p></article><article><span>02</span><h3>Make it matter.</h3><p>Every decision should serve the people on the other side of the screen.</p></article><article><span>03</span><h3>Stay close.</h3><p>Small teams make better work when they collaborate without distance.</p></article></div></section><section className="studio-locations"><div><p className="eyebrow">BASED IN AFRICA. WORKING EVERYWHERE.</p><h2>Local roots.<br/><em>Open horizons.</em></h2></div><div className="location-list"><p><strong>Lagos</strong><span>Headquarters · Nigeria</span></p><p><strong>Ekpoma</strong><span>Studio · Edo State</span></p><p><strong>Worldwide</strong><span>Remote collaboration · across time zones</span></p></div></section><Callout/></>
}

function ContactPage() {
  return <><PageIntro number="04" kicker="LET'S MAKE A GOOD THING" title="Tell us" italic="everything." description="A new idea, a knotty challenge, or a first step you cannot quite see yet. We would love to hear what you are thinking."/><section className="contact-page"><div className="contact-page-aside"><p className="eyebrow">START A CONVERSATION</p><a href="mailto:setalstudio@gmail.com">setalstudio@gmail.com <ArrowUpRight size={15}/></a><a href="tel:+2347046787443">+234 704 678 7443</a><p>We respond to thoughtful enquiries within two working days.</p><div className="contact-social"><span>LAGOS · EKPOMA · EVERYWHERE</span><a href="https://wa.me/2348029430064" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14}/></a></div></div><form className="contact-brief" action="mailto:setalstudio@gmail.com" method="get" encType="text/plain"><label>Your name<input name="name" autoComplete="name" placeholder="Name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@yourbrand.com" required/></label><label>What do you need?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Brand identity</option><option>Website or digital experience</option><option>Interactive / motion</option><option>Digital product</option><option>Not sure yet</option></select></label><label>Project notes<textarea name="brief" rows={5} placeholder="A little context, the big ambition, what success looks like…" required/></label><button className="button button-yellow" type="submit">Prepare your enquiry <ArrowUpRight size={15}/></button><p className="form-hint">This opens your email app with your message ready to send.</p></form></section><section className="contact-bottom"><span>GOOD PROJECTS BEGIN WITH GOOD CONVERSATIONS.</span><Link href="/work">Explore selected work <ArrowRight size={15}/></Link></section></>
}

function Callout() {
  return <section className="page-callout"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let&apos;s make it<br/><em>unforgettable.</em></h2><Link href="/contact">Start a conversation <ArrowUpRight size={16}/></Link></section>
}

export default function SitePage({ page }: { page: PageName }) {
  const content = { work: <WorkPage/>, services: <ServicesPage/>, studio: <StudioPage/>, contact: <ContactPage/> }[page]
  return <main className="multi-page-site"><SiteHeader/>{content}<SiteFooter/></main>
}
