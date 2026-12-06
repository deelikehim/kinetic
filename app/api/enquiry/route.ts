import { handleEnquiry } from '@/lib/enquiry-handler'

export function POST(request: Request) {
  return handleEnquiry(request, {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  })
}
