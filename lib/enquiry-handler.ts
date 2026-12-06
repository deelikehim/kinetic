const allowedServices = new Set([
  'Landing pages',
  'Full business websites',
  'Web applications',
  'Online stores',
  'Mobile apps',
  'Website care & support',
  'Logo design',
])

const allowedBudgets = new Set([
  '₦80–250k (£45–130)',
  '₦250–600k (£130–320)',
  '₦600k–1.2M (£320–640)',
  '₦1.2M+ (£640+)',
])

const allowedContactMethods = new Set(['WhatsApp', 'Phone call', 'Telegram', 'Email'])
const allowedCountryCodes = new Set(['+234', '+233', '+44', '+1', '+27'])

export type EnquiryEnvironment = {
  TELEGRAM_BOT_TOKEN?: string
  TELEGRAM_CHAT_ID?: string
}

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function singleLine(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return ''
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength)
}

function multiline(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return ''
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, maxLength)
}

export async function handleEnquiry(request: Request, env: EnquiryEnvironment) {
  const botToken = env.TELEGRAM_BOT_TOKEN
  const chatId = env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    return jsonResponse({ error: 'Enquiry delivery is not configured.' }, 503)
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 16_000) {
    return jsonResponse({ error: 'The enquiry is too large.' }, 413)
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return jsonResponse({ error: 'Please check the form and try again.' }, 400)
  }

  if (!isRecord(payload)) {
    return jsonResponse({ error: 'Please check the form and try again.' }, 400)
  }

  if (singleLine(payload.website, 200)) {
    return jsonResponse({ success: true })
  }

  const rawName = typeof payload.name === 'string' ? payload.name.trim() : ''
  const rawEmail = typeof payload.email === 'string' ? payload.email.trim() : ''
  const rawCompany = typeof payload.company === 'string' ? payload.company.trim() : ''
  const rawPhone = typeof payload.phone === 'string' ? payload.phone.trim() : ''
  const rawBrief = typeof payload.brief === 'string' ? payload.brief.trim() : ''
  const services = Array.isArray(payload.services) ? payload.services : []

  const name = singleLine(rawName, 100)
  const email = singleLine(rawEmail, 254)
  const company = singleLine(rawCompany, 120)
  const countryCode = singleLine(payload.countryCode, 5)
  const phone = singleLine(rawPhone, 30)
  const budget = singleLine(payload.budget, 80)
  const preferredContact = singleLine(payload.preferredContact, 30)
  const brief = multiline(rawBrief, 3_000)

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const validPhone = /^[\d\s().-]{6,30}$/.test(phone)
  const validServices = services.every(
    (service): service is string => typeof service === 'string' && allowedServices.has(service),
  )

  if (
    !name || rawName.length > 100 ||
    !validEmail || rawEmail.length > 254 ||
    rawCompany.length > 120 ||
    !allowedCountryCodes.has(countryCode) ||
    !validPhone ||
    !Array.isArray(payload.services) || services.length > allowedServices.size || !validServices ||
    (budget !== '' && !allowedBudgets.has(budget)) ||
    !allowedContactMethods.has(preferredContact) ||
    !brief || rawBrief.length > 3_000
  ) {
    return jsonResponse({ error: 'Please check the form and try again.' }, 400)
  }

  const uniqueServices = [...new Set(services as string[])]
  const message = [
    'New SETAL Studio enquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || 'Not provided'}`,
    `Phone: ${countryCode} ${phone}`,
    `Service tier: ${uniqueServices.length ? uniqueServices.join(', ') : 'Not selected'}`,
    `Budget: ${budget || 'Not selected'}`,
    `Preferred contact: ${preferredContact}`,
    '',
    'Project details:',
    brief,
  ].join('\n')

  const abortController = new AbortController()
  const timeout = setTimeout(() => abortController.abort(), 10_000)

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        disable_web_page_preview: true,
      }),
      cache: 'no-store',
      signal: abortController.signal,
    })
    const telegramResult = await telegramResponse.json().catch(() => null) as { ok?: boolean } | null

    if (!telegramResponse.ok || telegramResult?.ok !== true) {
      return jsonResponse({ error: 'We could not send your enquiry. Please try again.' }, 502)
    }

    return jsonResponse({ success: true })
  } catch {
    return jsonResponse({ error: 'We could not send your enquiry. Please try again.' }, 502)
  } finally {
    clearTimeout(timeout)
  }
}
