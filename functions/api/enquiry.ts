import { handleEnquiry, type EnquiryEnvironment } from '../../lib/enquiry-handler'

type PagesPostContext = {
  request: Request
  env: EnquiryEnvironment
}

export function onRequestPost({ request, env }: PagesPostContext) {
  return handleEnquiry(request, env)
}
