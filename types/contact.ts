/** Service the visitor is asking about. `unsure` is a valid answer. */
export type ContactService = 'ai-integration' | 'ai-automation' | 'custom-system' | 'unsure'

/**
 * JSON body the website POSTs to NUXT_PUBLIC_CONTACT_API_URL.
 * The sender is public/js/contact.js; keep both files in step.
 */
export interface ContactRequest {
  /** 1-100 characters */
  name: string
  /** Valid email address */
  email: string
  /** Optional on the form; null when left empty */
  company: string | null
  /** Optional phone or WhatsApp number, as typed; null when left empty */
  phone: string | null
  service: ContactService
  /** 1-4000 characters */
  message: string
  /** Where the request came from */
  meta: {
    /** Path of the page the form was sent from, e.g. "/services/ai-automation" */
    page: string
    /** document.referrer, or null */
    referrer: string | null
    /** utm_* query parameters found on the page URL; {} when there are none */
    utm: Record<string, string>
    /** ISO 8601, visitor's clock */
    submittedAt: string
  }
  /** Honeypot. Always "" from a person; drop the request if it holds text. */
  website: string
}

/**
 * Any 2xx means "received". The body is ignored, so an empty 204 is fine.
 * Return 422 with this shape to show messages under the matching fields.
 */
export interface ContactErrorResponse {
  errors?: Partial<Record<'name' | 'email' | 'company' | 'phone' | 'service' | 'message', string>>
}
