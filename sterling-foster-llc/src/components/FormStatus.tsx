export type SendState = 'idle' | 'sent' | 'failed'

export function FormStatus({ state }: { state: SendState }) {
  return (
    <div role="status">
      {state === 'sent' && (
        <p className="form-message form-message-success">
          Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
        </p>
      )}
      {state === 'failed' && (
        <p className="form-message form-message-error">
          Something went wrong. Please try again or contact us directly.
        </p>
      )}
    </div>
  )
}

/** Hidden fields for submissions made before hydration, plus the honeypot. */
export function FallbackFields({ subjectLine, message }: { subjectLine: string; message?: string }) {
  return (
    <>
      <input type="hidden" name="_subject" value={subjectLine} />
      {message && <input type="hidden" name="message" value={message} />}
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
    </>
  )
}

/** Bots fill the hidden honeypot field; people never see it. */
export function isSpam(form: HTMLFormElement) {
  return Boolean(new FormData(form).get('_honey'))
}
