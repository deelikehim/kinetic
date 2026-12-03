'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { ProcessTimeline, ProjectShowcase } from '@/components/setal-interactions'
import StudioMeaning from '@/components/studio-meaning'
import ContactBriefForm from '@/components/contact-brief-form'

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
  { n: '01', title: 'Landing pages', text: 'A focused, single-page website for a product launch, campaign, waitlist or lead-generation goal. We design the page, add a clear contact form and make sure it works smoothly on phones.', deliverables: 'Single-page design · Contact form · Mobile-ready build · Basic SEO & analytics' },
  { n: '02', title: 'Full business websites', text: 'A complete multi-page website for your business, with clear pages for your services, story and contact details. We can add a content editor so your team can update the site without a developer.', deliverables: 'Up to 10 pages · Custom design · Content editor · Search-friendly setup' },
  { n: '03', title: 'Web applications', text: 'Custom online tools such as dashboards, customer portals and booking or membership systems. People can sign in, use the features they need and manage their information securely.', deliverables: 'User accounts · Database · Admin tools · Third-party connections' },
  { n: '04', title: 'Online stores', text: 'An online shop where customers can browse products, add them to a cart and place orders. We build the storefront and connect the product, checkout and order-management tools your shop needs.', deliverables: 'Product pages · Shopping cart · Checkout · Shipping & payments' },
  { n: '05', title: 'Mobile apps', text: 'A single app built for both iPhone and Android. We take the idea from a first working version through testing and app-store submission.', deliverables: 'iOS & Android · App design · Testing · App-store launch' },
  { n: '06', title: 'Website care & support', text: 'Help after launch to keep your website running well. We can handle updates, fixes, content changes, hosting checks and ongoing improvements.', deliverables: 'Updates · Fixes · Hosting checks · Ongoing support' },
  { n: '07', title: 'Logo design', text: 'A clear, memorable logo for your business, with versions that work across your website, social media, documents and print.', deliverables: 'Logo concepts · Final logo files · Colour & black-and-white versions · Web-ready exports' },
]

function SiteHeader() {
  const pathname = usePathname() || '/'
  const activePath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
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

  return <header className="site-header"><Link className="site-brand" href="/" aria-label="SETAL Studio home"><span className="site-brand-mark">S</span><span>SETAL<span className="brand-period">.</span><small>INDEPENDENT DIGITAL STUDIO</small></span></Link><nav className="site-nav" aria-label="Main navigation">{mobileNavigation.map((item) => { const isCurrent = activePath === item.href; return <Link key={item.href} href={item.href} aria-current={isCurrent ? 'page' : undefined}>{item.label}</Link> })}</nav><Link className="site-header-cta" href="/contact">Start a project <ArrowUpRight size={15} aria-hidden="true" /></Link><details className="site-mobile-menu"><summary aria-label="Toggle navigation"><Menu className="mobile-menu-open" size={22} aria-hidden="true" /><X className="mobile-menu-close" size={22} aria-hidden="true" /></summary><nav aria-label="Mobile navigation">{mobileNavigation.map((item, index) => <Link href={item.href} key={item.href} onClick={closeMobileMenu} aria-current={activePath === item.href ? 'page' : undefined}><span className="mobile-menu-number">0{index + 1}</span><span>{item.label}</span></Link>)}<Link className="mobile-menu-cta" href="/contact" onClick={closeMobileMenu}>Start a project <ArrowUpRight aria-hidden="true" /></Link></nav></details></header>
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
    { name: 'Landing page', price: '₦150,000', usdPrice: '$100', descriptor: 'One page for a product launch, campaign or lead form. Designed for mobile and built to load quickly.', timing: '1–2 weeks' },
    { name: 'Full website', price: '₦210,000', usdPrice: '$140', descriptor: 'A custom business website with up to 10 pages and an editor for updating your own content.', timing: '4–6 weeks' },
    { name: 'Web app / online store', price: '₦300,000', usdPrice: '$200', descriptor: 'A custom dashboard, customer portal or online shop with the features your business needs.', timing: '6–10 weeks' },
    { name: 'Mobile app', price: '₦1,150,000', usdPrice: '$770', descriptor: 'An app for iPhone and Android, from the first version through app-store launch.', timing: '8–14 weeks' },
  ]

  return <><PageIntro number="02" kicker="WEB DESIGN & DEVELOPMENT" title="Websites, apps," italic="online stores." description="We design, build and support websites and apps for businesses—from a one-page launch site to an online store or custom web application."/><section className="page-section services-index"><div className="services-side-note"><p className="eyebrow">WHAT WE BUILD</p><p>Landing pages, full business websites, online stores and custom web apps. We can take your project from the first design through launch and ongoing support.</p><Link className="inline-arrow" href="/contact">Discuss a project <ArrowUpRight size={15}/></Link></div><div className="offer-list">{offerings.map((offer) => <details className="offer-row" key={offer.n}><summary><span>{offer.n}</span><h2>{offer.title}</h2><ArrowDownRight className="offer-arrow" size={20}/></summary><div><p>{offer.text}</p><small>{offer.deliverables}</small></div></details>)}</div></section><section className="services-process"><p className="eyebrow">HOW WE GET THERE</p><h2>Thoughtful from<br/><em>the first hello.</em></h2><ProcessTimeline/></section><section className="services-pricing"><div className="services-pricing-heading"><div><p className="eyebrow">PROJECT TYPES & PRICES</p><h2>Straightforward<br/><em>starting prices.</em></h2></div><p>These are starting prices. The final quote depends on the pages, features and content your project needs. Dollar figures are approximate; final quotes are confirmed in naira.</p></div><div className="services-price-grid">{priceTiers.map((tier, index) => <article className="services-price-card" key={tier.name}><span>0{index + 1} / {tier.timing}</span><h3>{tier.name}</h3><p className="services-price"><span className="services-price-primary">From {tier.price}</span><span className="services-price-usd">Approx. {tier.usdPrice} USD</span></p><p>{tier.descriptor}</p><Link href="/contact">Discuss this project <ArrowUpRight size={15}/></Link></article>)}</div></section><section className="pricing-note"><p className="eyebrow">A GOOD PLACE TO START</p><h2>Honest scopes.<br/><em>No surprises.</em></h2><p>We’ll define the real challenge, align on what success looks like, then share a transparent proposal before work begins.</p><Link className="button button-yellow" href="/contact">Get a project estimate <ArrowUpRight size={15}/></Link></section><Callout/></>
}

function StudioPage() {
  return <><PageIntro number="03" kicker="THE STUDIO" title="Small by choice." italic="Big on intent." description="SETAL is an independent creative studio from Lagos, Nigeria. We bring design, technology and strategy together to help ambitious people make a lasting impression."/><StudioMeaning/><section className="studio-feature"><div className="studio-feature-image"><img src="/setal/hero.jpg" alt="Colorful liquid-metal artwork expressing SETAL Studio's experimental approach"/><span>INDEPENDENT SINCE 2026</span></div><div className="studio-feature-copy"><p className="eyebrow">A STUDIO WITH A POINT OF VIEW</p><h2>We make the<br/>exceptions.</h2><p>The internet has become a sea of sameness. We exist to make the exceptions—work with a clear idea, a human point of view and the craft to carry it through.</p><p>Founded in Lagos, SETAL works across identities, websites and interactive experiences. We partner with a deliberately small number of clients so every collaboration gets the attention it deserves.</p><Link className="inline-arrow" href="/contact">Meet us where you are <ArrowUpRight size={15}/></Link></div></section><section className="studio-principles"><p className="eyebrow">WHAT WE BELIEVE</p><div className="principle-grid"><article><span>01</span><h3>Curiosity first.</h3><p>Ask better questions before reaching for familiar answers.</p></article><article><span>02</span><h3>Make it matter.</h3><p>Every decision should serve the people on the other side of the screen.</p></article><article><span>03</span><h3>Stay close.</h3><p>Small teams make better work when they collaborate without distance.</p></article></div></section><section className="studio-locations"><div><p className="eyebrow">BASED IN AFRICA. WORKING EVERYWHERE.</p><h2>Local roots.<br/><em>Open horizons.</em></h2></div><div className="location-list"><p><strong>Lagos</strong><span>Headquarters · Nigeria</span></p><p><strong>Ekpoma</strong><span>Studio · Edo State</span></p><p><strong>Worldwide</strong><span>Remote collaboration · across time zones</span></p></div></section><Callout/></>
}

function ContactPage() {
  return <><PageIntro number="04" kicker="LET'S MAKE A GOOD THING" title="Tell us" italic="everything." description="A new idea, a knotty challenge, or a first step you cannot quite see yet. We would love to hear what you are thinking."/><ContactBriefForm/><section className="contact-bottom"><span>GOOD PROJECTS BEGIN WITH GOOD CONVERSATIONS.</span><Link href="/work">Explore selected work <ArrowRight size={15}/></Link></section></>
}

function Callout() {
  return <section className="page-callout"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let&apos;s make it<br/><em>unforgettable.</em></h2><Link href="/contact">Start a conversation <ArrowUpRight size={16}/></Link></section>
}

export default function SitePage({ page }: { page: PageName }) {
  const content = { work: <WorkPage/>, services: <ServicesPage/>, studio: <StudioPage/>, contact: <ContactPage/> }[page]
  return <main className="multi-page-site"><SiteHeader/>{content}<SiteFooter/></main>
}
