import { contact } from '@/data/site'

/** Plain form target, used when the form is submitted before hydration. */
export const INQUIRY_ACTION = `https://formsubmit.co/${contact.email}`
const INQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${contact.email}`

export type Inquiry = {
  email: string
  subjectLine: string
  message: string
  name?: string
  phone?: string
  subject?: string
}

export async function sendInquiry({ subjectLine, ...fields }: Inquiry) {
  const response = await fetch(INQUIRY_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, _subject: subjectLine, _captcha: 'false' }),
  })
  // FormSubmit reports some failures as 200 with success: "false".
  const result = await response.json().catch(() => null)
  if (!response.ok || String(result?.success) !== 'true') {
    throw new Error(result?.message ?? `Inquiry failed (${response.status})`)
  }
}

export function requiredField(label: string) {
  return ({ value }: { value: string }) =>
    value.trim() ? undefined : `${label} is required.`
}

export function emailField({ value }: { value: string }) {
  if (!value.trim()) return 'Email address is required.'
  return /^\S+@\S+\.\S+$/.test(value.trim())
    ? undefined
    : 'Enter a valid email address.'
}
