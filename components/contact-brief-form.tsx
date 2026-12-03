'use client'

import type { FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, MessageCircle, MessageSquare, Phone, Send } from 'lucide-react'

const services = [
  'Landing pages',
  'Full business websites',
  'Web applications',
  'Online stores',
  'Mobile apps',
  'Website care & support',
  'Logo design',
]

const budgets = [
  { value: '₦80–250k', comparison: '£45–130' },
  { value: '₦250–600k', comparison: '£130–320' },
  { value: '₦600k–1.2M', comparison: '£320–640' },
  { value: '₦1.2M+', comparison: '£640+' },
]

const methods = ['WhatsApp', 'Phone call', 'Telegram', 'Email']

const quickLinks = [
  { title: 'WhatsApp', detail: 'Instant chat · fastest reply', href: 'https://wa.me/2348029430064', Icon: MessageCircle, external: true },
  { title: 'Phone call', detail: 'Speak with us directly', href: 'tel:+2347046787443', Icon: Phone, external: false },
  { title: 'Telegram', detail: 'Quick async messaging', href: 'https://t.me/+2347046787443', Icon: Send, external: true },
  { title: 'SMS', detail: 'Text us directly', href: 'sms:+2347046787443', Icon: MessageSquare, external: false },
]

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const formData = new FormData(event.currentTarget)
  const servicesSelected = formData.getAll('services').join(', ') || 'Not selected'
  const phone = `${formData.get('countryCode')} ${formData.get('phone')}`
  const body = [
    `Name: ${formData.get('name')}`,
    `Email: ${formData.get('email')}`,
    `Company: ${formData.get('company') || 'Not provided'}`,
    `Phone: ${phone}`,
    `Service tier: ${servicesSelected}`,
    `Budget: ${formData.get('budget') || 'Not selected'}`,
    `Preferred contact: ${formData.get('preferredContact')}`,
    '',
    'Project details:',
    String(formData.get('brief') || ''),
  ].join('\n')
  const subject = `Project enquiry — ${formData.get('name')}`
  window.location.href = `mailto:setalstudio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function ContactBriefForm() {
  return (
    <section className="contact-page" aria-label="Project enquiry and studio contact details">
      <form className="contact-brief" onSubmit={handleSubmit}>
        <label className="contact-field">
          <span className="contact-label">Your name</span>
          <input name="name" autoComplete="name" placeholder="Name" required />
        </label>

        <label className="contact-field">
          <span className="contact-label">Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@yourbrand.com" required />
        </label>

        <label className="contact-field">
          <span className="contact-label">Company (optional)</span>
          <input name="company" autoComplete="organization" placeholder="Your company" />
        </label>

        <div className="contact-field">
          <span className="contact-label" id="phone-number-label">Phone number</span>
          <span className="contact-phone-row">
            <select name="countryCode" aria-label="Country calling code" defaultValue="+234">
              <option value="+234">Nigeria (+234)</option>
              <option value="+233">Ghana (+233)</option>
              <option value="+44">United Kingdom (+44)</option>
              <option value="+1">United States (+1)</option>
              <option value="+27">South Africa (+27)</option>
            </select>
            <input name="phone" type="tel" autoComplete="tel-national" aria-labelledby="phone-number-label" placeholder="802 943 0064" required />
          </span>
        </div>

        <fieldset className="brief-choice-group">
          <legend className="contact-label">Service tier</legend>
          <div className="brief-chip-list">
            {services.map((service) => (
              <label className="brief-chip" key={service}>
                <input type="checkbox" name="services" value={service} />
                <span>{service}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="brief-choice-group">
          <legend className="contact-label">Budget (₦ / £)</legend>
          <div className="brief-budget-list">
            {budgets.map((budget) => (
              <label className="brief-budget-option" key={budget.value}>
                <input type="radio" name="budget" value={`${budget.value} (${budget.comparison})`} />
                <span><strong>{budget.value}</strong><small>{budget.comparison}</small></span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="brief-choice-group">
          <legend className="contact-label">Preferred contact method</legend>
          <div className="brief-method-list">
            {methods.map((method) => (
              <label className="brief-method-option" key={method}>
                <input type="radio" name="preferredContact" value={method} defaultChecked={method === 'WhatsApp'} />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="contact-field contact-project-field">
          <span className="contact-label">Tell us about your project</span>
          <textarea name="brief" rows={4} placeholder="Goals, timeline, references, anything we should know…" required />
        </label>

        <button className="button button-yellow contact-submit" type="submit">Send brief <ArrowRight aria-hidden="true" /></button>
        <p className="form-hint">Your email app opens with the brief ready to send.</p>
      </form>

      <aside className="contact-page-aside" aria-label="Contact SETAL Studio">
        <section className="contact-aside-block contact-direct-details">
          <p className="contact-label">Email</p>
          <a className="contact-email-link" href="mailto:setalstudio@gmail.com">setalstudio@gmail.com <ArrowUpRight aria-hidden="true" /></a>
          <p className="contact-label contact-phone-label">Reach us by phone</p>
          <a className="contact-phone-link" href="tel:+2347046787443">+234 704 678 7443</a>
        </section>

        <nav className="contact-quick-links" aria-label="Quick messaging options">
          {quickLinks.map(({ title, detail, href, Icon, external }) => (
            <a className="contact-quick-link" href={href} key={title} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
              <span className="contact-quick-icon"><Icon aria-hidden="true" /></span>
              <span className="contact-quick-copy"><strong>{title}</strong><small>{detail}</small></span>
              <ArrowRight className="contact-quick-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <section className="contact-aside-block">
          <p className="contact-label">Studios</p>
          <ul className="contact-studios">
            <li><strong>Lagos (HQ)</strong><span>Egbeda, Mainland, Lagos, Nigeria</span></li>
            <li><strong>Ekpoma</strong><span>Oxford Road, Ihumudumu, Ekpoma, Edo, Nigeria</span></li>
            <li><strong>Manchester, UK</strong><span>Opening soon</span></li>
          </ul>
        </section>

        <section className="contact-aside-block contact-regions">
          <p className="contact-label">Regions we serve</p>
          <p>Africa · Europe · Americas · Asia · Oceania</p>
        </section>

        <section className="contact-aside-block">
          <p className="contact-label">Availability</p>
          <div className="contact-availability"><span>Q4 2026</span><strong>Open</strong></div>
        </section>
      </aside>
    </section>
  )
}
