'use client'

import { ArrowDown, ArrowUpRight, Asterisk, Menu } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { ProcessTimeline, ProjectShowcase, TestimonialSlider } from '@/components/setal-interactions'

const services = [
  {
    title: 'Landing pages',
    description: 'High-converting, single-page experiences crafted to launch products, capture leads, and tell one focused story with cinematic motion.',
    price: 'From ₦150,000',
    pounds: '≈ £80',
    timing: '1–2 weeks',
    inclusions: ['Art direction & copy', 'Responsive design', 'Lead / contact form', 'Analytics & SEO'],
  },
  {
    title: 'Full websites',
    description: 'Bespoke multi-page websites for brands, agencies, and founders. Every section is composed around your narrative and audience.',
    price: 'From ₦210,000',
    pounds: '≈ £110',
    timing: '4–6 weeks',
    inclusions: ['UX architecture', 'High-fidelity design', 'CMS integration', 'Performance tuning'],
  },
  {
    title: 'Web applications',
    description: 'Custom dashboards, SaaS platforms, and internal tools—engineered to scale, from member portals to complex products.',
    price: 'From ₦300,000',
    pounds: '≈ £160',
    timing: '6–10 weeks',
    inclusions: ['Auth & roles', 'Database design', 'API & integrations', 'Admin panels'],
  },
  {
    title: 'E-commerce & shopping',
    description: 'Conversion-led online stores with secure checkout, inventory, shipping, and global payments—Shopify, headless, or fully custom.',
    price: 'From ₦300,000',
    pounds: '≈ £160',
    timing: '5–8 weeks',
    inclusions: ['Storefront design', 'Payments & shipping', 'Product CMS', 'Order workflows'],
  },
  {
    title: 'Mobile apps',
    description: 'Cross-platform iOS and Android apps that feel native, from MVP to flagship product, with smooth animation and offline support.',
    price: 'From ₦1,150,000',
    pounds: '≈ £620',
    timing: '8–14 weeks',
    inclusions: ['iOS & Android', 'Push notifications', 'App store launch', 'Post-launch updates'],
  },
  {
    title: 'Care & strategy',
    description: 'Ongoing maintenance, hosting, content updates, and growth strategy so your product compounds in value after launch.',
    price: 'From ₦85,000',
    pounds: '≈ £45 / month',
    timing: 'Monthly',
    inclusions: ['Hosting & uptime', 'Monthly updates', 'SEO & analytics', 'Growth consulting'],
  },
  {
    title: 'Logo design',
    description: 'Distinctive wordmarks, symbols, and complete logo systems designed to make premium brands instantly recognizable.',
    price: 'From ₦80,000',
    pounds: '≈ £45',
    timing: '1–2 weeks',
    inclusions: ['3 initial concepts', 'Final logo suite', 'Colour & monochrome variants', 'SVG, PNG & PDF source files'],
  },
]

const packages = [
  {
    name: 'Launch',
    price: '₦150,000',
    pounds: '≈ £80',
    descriptor: 'A single, high-impact landing page for product launches, campaigns, and lead capture. Shipped in 1–2 weeks.',
    inclusions: ['Custom landing page', 'Mobile-first design', 'Contact / lead form', 'Basic SEO & analytics', '1 round of revisions'],
  },
  {
    name: 'Signature',
    price: '₦210,000',
    pounds: '≈ £110',
    descriptor: 'The flagship engagement: a complete multi-page website with motion, CMS, and engineering done in-studio.',
    inclusions: ['Up to 10 bespoke pages', 'CMS so you can edit content', 'Custom motion & micro-interactions', 'On-page SEO + performance', '3 months post-launch care'],
    featured: true,
  },
  {
    name: 'Platform',
    price: '₦300,000',
    pounds: '≈ £160',
    descriptor: 'Web apps, dashboards, and e-commerce stores with secure payments, accounts, and admin tools.',
    inclusions: ['User auth & accounts', 'Database & admin panel', 'Payments & checkout', 'Third-party integrations', '6 months priority support'],
  },
  {
    name: 'Mobile',
    price: '₦1,150,000',
    pounds: '≈ £620',
    descriptor: 'Cross-platform mobile apps that feel native, from MVP through App Store and Play Store launch.',
    inclusions: ['iOS + Android build', 'Push notifications', 'Offline-friendly UX', 'Store submission', 'Ongoing version updates'],
  },
]

const faqs = [
  {
    question: 'What does a typical engagement cost?',
    answer: 'Logo design starts from ₦80,000 / £45. Landing pages start from ₦150,000 / £80. Full websites start from ₦210,000 / £110. Web applications and e-commerce platforms start from ₦300,000 / £160. Mobile apps start from ₦1,150,000 / £620. Every proposal is bespoke to your scope.',
  },
  {
    question: 'Where is the studio based?',
    answer: 'We are headquartered in Lagos, Nigeria, with a second studio in Ekpoma, Edo State, and a Manchester (UK) studio opening soon. We serve clients across Africa, Europe, the Americas, Asia, and Oceania.',
  },
  {
    question: 'How do we get started?',
    answer: 'Send a brief through the form below, reach us by WhatsApp or call, or email setalstudio@gmail.com. We reply to every serious enquiry within 48 hours.',
  },
]

const navigation = [
  { label: 'Work', href: '#selected-work' },
  { label: 'Services', href: '#services' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
]

function InquiryForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Project enquiry — ${String(data.get('name') || 'New client')}`
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      `Budget: ${data.get('budget')}`,
      `Preferred contact: ${data.get('method')}`,
      '',
      'Project brief:',
      data.get('brief'),
    ].join('\n')
    window.location.href = `mailto:setalstudio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Your name</span>
          <input autoComplete="name" name="name" required placeholder="How should we call you?" />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input autoComplete="email" name="email" type="email" required placeholder="you@yourbrand.com" />
        </label>
        <label className="form-field">
          <span>What are you looking to make?</span>
          <select defaultValue="" name="service" required>
            <option disabled value="">Choose a service</option>
            {services.map((service) => <option key={service.title}>{service.title}</option>)}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="form-field">
          <span>Budget (₦ / £)</span>
          <select defaultValue="" name="budget" required>
            <option disabled value="">Choose a range</option>
            <option>₦80–250k / £45–130</option>
            <option>₦250–600k / £130–320</option>
            <option>₦600k–1.2M</option>
            <option>₦1.2M+ / £640+</option>
          </select>
        </label>
        <label className="form-field">
          <span>Preferred contact method</span>
          <select defaultValue="Email" name="method">
            <option>Email</option>
            <option>WhatsApp</option>
            <option>Phone call</option>
            <option>Telegram</option>
            <option>SMS</option>
          </select>
        </label>
        <label className="form-field form-field-wide">
          <span>A little about the project</span>
          <textarea name="brief" required rows={4} placeholder="The big idea, the small details, the things you want people to feel…" />
        </label>
      </div>
      <div className="form-submit-row">
        <p>Your enquiry opens in your email app. We reply to every serious brief within 48 hours.</p>
        <button className="button button-yellow" type="submit">Send a brief <ArrowUpRight aria-hidden="true" /></button>
      </div>
      {sent && <p className="form-status" role="status">Your email app should open with the brief ready to send.</p>}
    </form>
  )
}

export default function StudioExperience() {
  return (
    <main className="studio-shell" id="index">
      <header className="topbar">
        <a className="brand-lockup" href="#index" aria-label="SETAL Studio, home">
          <span className="brand-mark">S</span>
          <span className="brand-word">SETAL<span className="brand-period">.</span></span>
          <span className="brand-caption">STUDIO — EST. 2019</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Start a project <ArrowUpRight aria-hidden="true" /></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><Menu aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href="#contact">Start a project</a>
          </nav>
        </details>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true"><img src="/setal/hero.jpg" alt="" fetchPriority="high" /></div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="live-dot" /> INDEPENDENT STUDIO · LAGOS, NIGERIA</div>
          <h1 id="hero-title">We design the<br /><em>internet&apos;s</em> most<br />coveted brands.</h1>
          <p className="hero-description">SETAL is an independent studio of seven designers, engineers and strategists. We build identities, websites and interactive experiences for brands that refuse to look like everyone else.</p>
          <div className="hero-actions">
            <a className="button button-yellow" href="#selected-work">View selected work <ArrowDown aria-hidden="true" /></a>
            <a className="hero-email" href="mailto:setalstudio@gmail.com">47 brands trust SETAL <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>INDEX / 2026</span></div>
        <Asterisk className="hero-asterisk" aria-hidden="true" />
      </section>

      <div className="expertise-marquee" aria-label="Our capabilities">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((copy) => <div className="marquee-set" aria-hidden={copy > 0} key={copy}>
            {['Strategy', 'Identity', 'Websites', 'Interactive', 'Motion', 'Engineering'].map((label) => <span key={label}>{label}<i aria-hidden="true">✳</i></span>)}
          </div>)}
        </div>
      </div>

      <section className="stat-strip" aria-label="Studio at a glance">
        <div><strong>47</strong><span>BRANDS THAT TRUST SETAL</span></div>
        <div><strong>07</strong><span>DESIGNERS, ENGINEERS & STRATEGISTS</span></div>
        <div><strong>12</strong><span>PROJECTS A YEAR. NEVER MORE.</span></div>
      </section>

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
          {['OJB ARCHITECTS', 'BARKYARD SPOT', 'CLIMAX CLUB', 'WESTFIELD', 'NBTI JOURNAL', 'TIC LAGOS', 'SETAL STUDIO'].map((client, index) => <span key={client}>{client}{index < 6 && <i aria-hidden="true">✳</i>}</span>)}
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

      <section className="services-section section-wrap" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div><p className="eyebrow">[ 06 ] WHAT WE DO</p><h2 id="services-title">What we do<br /><em>extraordinarily well.</em></h2></div>
          <p className="section-intro">From first idea to the final pixel. Every engagement is built around the thing only your brand can do.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => <details className="service-card" key={service.title}>
            <summary><span className="service-number">0{index + 1}</span><span className="service-name">{service.title}</span><span className="service-price">{service.price}<small>{service.pounds}</small></span><span className="service-time">{service.timing}</span><span className="service-toggle" aria-hidden="true">+</span></summary>
            <div className="service-details"><p>{service.description}</p><ul>{service.inclusions.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </details>)}
        </div>

        <div className="package-heading"><div><p className="eyebrow">A FEW WAYS TO BEGIN</p><h3>Clear scope.<br /><em>Good momentum.</em></h3></div><p>Starting points for the most common kinds of work. We&apos;ll shape the right scope together.</p></div>
        <div className="package-grid">
          {packages.map((item) => <article className={`package-card${item.featured ? ' package-featured' : ''}`} key={item.name}>
            {item.featured && <span className="package-badge">MOST CHOSEN</span>}
            <span className="package-name">{item.name}</span><p className="package-price">{item.price}<small>{item.pounds}</small></p>
            <p className="package-descriptor">{item.descriptor}</p><ul>{item.inclusions.map((point) => <li key={point}>{point}</li>)}</ul>
            <a className="package-cta" href="#contact">Talk about {item.name.toLowerCase()} <ArrowUpRight aria-hidden="true" /></a>
          </article>)}
        </div>

        <div className="faq-block"><p className="eyebrow">GOOD QUESTIONS, GOOD ANSWERS</p><div className="faq-list">{faqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-heading"><p className="eyebrow">[ INQUIRY ] LET&apos;S MAKE A GOOD THING</p><h2 id="contact-title">Tell us<br /><em>everything.</em></h2><p>Let&apos;s build something unforgettable.</p><a className="contact-email" href="mailto:setalstudio@gmail.com">setalstudio@gmail.com <ArrowUpRight aria-hidden="true" /></a></div>
        <InquiryForm />
        <div className="contact-details">
          <div><span className="contact-label">REACH US</span><a href="tel:+2347046787443">+234 704 678 7443</a><a href="https://wa.me/2348029430064" target="_blank" rel="noreferrer">WhatsApp · +234 802 943 0064 <ArrowUpRight aria-hidden="true" /></a><span>Quick async messaging on Telegram</span></div>
          <div><span className="contact-label">STUDIOS</span><span>Lagos (HQ) · Egbeda, Mainland, Lagos</span><span>Ekpoma · Oxford Road, Ihumudumu, Edo</span><span>Manchester, UK · opening soon</span></div>
          <div><span className="contact-label">WORKING EVERYWHERE</span><span>Africa · Europe · Americas</span><span>Asia · Oceania · remote worldwide</span></div>
          <div><span className="contact-label">PREFER TO TALK?</span><span>20 minutes · free of charge</span><span>Google Meet · WhatsApp · Zoom</span><span>No sales script. Just a real conversation.</span></div>
        </div>
      </section>

      <section className="closing-cta" aria-label="Start a project"><span className="closing-spark" aria-hidden="true">✳</span><p>SMALL STUDIO. BIG FEELINGS.</p><h2>Let&apos;s build something<br /><em>unforgettable.</em></h2><a href="mailto:setalstudio@gmail.com?subject=Let%E2%80%99s%20build%20something%20unforgettable">Start a conversation <ArrowUpRight aria-hidden="true" /></a></section>

      <footer className="footer">
        <a className="footer-brand" href="#index"><span>SETAL<span className="brand-period">.</span></span><i>Studio</i></a>
        <div className="footer-nav"><a href="#selected-work">Work</a><a href="#process">Process</a><a href="#services">Services</a><a href="#studio">Manifesto</a><a href="#awards">Awards</a><a href="#contact">Contact</a></div>
        <p>© {new Date().getFullYear()} SETAL STUDIO<br />HEADQUARTERED IN LAGOS · SERVING THE WORLD</p>
      </footer>
    </main>
  )
}
