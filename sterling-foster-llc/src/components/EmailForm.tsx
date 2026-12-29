import { useForm } from '@tanstack/react-form'
import { useId, useState } from 'react'
import { emailField, INQUIRY_ACTION, sendInquiry } from '@/lib/inquiry'
import { FallbackFields, FormStatus, isSpam, type SendState } from './FormStatus'
import { Icon } from './Icon'

const SUBJECT = 'Request consultation'

/** Single-field email capture used in the CTA bands and the home footer. */
export function EmailForm({
  message,
  buttonLabel,
  className,
  buttonClassName = 'rts-btn btn-primary btn-white',
  placeholder = 'Enter Email Address',
  iconOnly = false,
}: {
  /** Tells the recipient which page the request came from. */
  message: string
  buttonLabel: string
  className?: string
  buttonClassName?: string
  placeholder?: string
  iconOnly?: boolean
}) {
  const id = useId()
  const [state, setState] = useState<SendState>('idle')
  const form = useForm({
    defaultValues: { email: '' },
    onSubmit: async ({ value, formApi }) => {
      setState('idle')
      try {
        await sendInquiry({ email: value.email.trim(), subjectLine: SUBJECT, message })
        formApi.reset()
        setState('sent')
      } catch {
        setState('failed')
      }
    },
  })

  return (
    <div className="email-form">
      <form
        className={className}
        action={INQUIRY_ACTION}
        method="POST"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          if (!isSpam(event.currentTarget)) void form.handleSubmit()
        }}
      >
        <form.Field name="email" validators={{ onSubmit: emailField }}>
          {(field) => (
            <input
              type="email"
              name="email"
              autoComplete="email"
              aria-label="Email address"
              aria-invalid={field.state.meta.errors.length > 0}
              aria-describedby={`${id}-error`}
              placeholder={placeholder}
              required
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          )}
        </form.Field>
        <FallbackFields subjectLine={SUBJECT} message={message} />
        <form.Subscribe selector={(s) => s.isSubmitting}>
          {(isSubmitting) => (
            <button
              type="submit"
              className={buttonClassName || undefined}
              disabled={isSubmitting}
              aria-label={iconOnly ? buttonLabel : undefined}
            >
              {iconOnly ? <Icon name="send" /> : isSubmitting ? 'Sending...' : buttonLabel}
            </button>
          )}
        </form.Subscribe>
      </form>
      {/* Outside the form: its button is positioned against the form's height. */}
      <form.Subscribe selector={(s) => s.fieldMeta.email?.errors[0]}>
        {(error) =>
          error && (
            <span id={`${id}-error`} className="field-error" role="alert">
              {error}
            </span>
          )
        }
      </form.Subscribe>
      <FormStatus state={state} />
    </div>
  )
}
