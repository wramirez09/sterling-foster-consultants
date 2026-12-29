import { useForm } from '@tanstack/react-form'
import { useState } from 'react'
import { emailField, INQUIRY_ACTION, requiredField, sendInquiry } from '@/lib/inquiry'
import { FallbackFields, FormStatus, isSpam, type SendState } from './FormStatus'

const defaultValues = { name: '', phone: '', email: '', subject: '', message: '' }

type FieldConfig = {
  name: keyof typeof defaultValues
  label: string
  placeholder: string
  type?: 'text' | 'tel' | 'email' | 'textarea'
  autoComplete?: string
  validate?: (input: { value: string }) => string | undefined
}

const contactFields: FieldConfig[] = [
  { name: 'name', label: 'Name', placeholder: 'Your Name', autoComplete: 'name', validate: requiredField('Name') },
  { name: 'phone', label: 'Phone Number', placeholder: 'Phone Number', type: 'tel', autoComplete: 'tel' },
]
const messageFields: FieldConfig[] = [
  { name: 'email', label: 'Email Address', placeholder: 'Email Address', type: 'email', autoComplete: 'email', validate: emailField },
  { name: 'subject', label: 'Subject', placeholder: 'Subject', validate: requiredField('Subject') },
  {
    name: 'message',
    label: 'Message',
    placeholder: 'Tell us about your audit, QMS, corrective action, or manufacturing quality needs',
    type: 'textarea',
    validate: requiredField('Message'),
  },
]

export function ConsultationForm({ page }: { page: 'home page' | 'contact page' }) {
  const subjectLine = `New consultation request from Sterling Foster website - contact form - ${page}`
  const [state, setState] = useState<SendState>('idle')
  const form = useForm({
    defaultValues,
    onSubmit: async ({ value, formApi }) => {
      setState('idle')
      try {
        await sendInquiry({ ...value, email: value.email.trim(), subjectLine })
        formApi.reset()
        setState('sent')
      } catch {
        setState('failed')
      }
    },
  })

  const renderField = ({ name, label, placeholder, type = 'text', autoComplete, validate }: FieldConfig) => (
    <form.Field key={name} name={name} validators={validate && { onSubmit: validate }}>
      {(field) => {
        const id = `consultation-${name}`
        const error = field.state.meta.errors[0]
        const control = {
          id,
          name,
          placeholder,
          autoComplete,
          required: Boolean(validate),
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? `${id}-error` : undefined,
          value: field.state.value,
          onBlur: field.handleBlur,
          onChange: (event: { target: { value: string } }) => field.handleChange(event.target.value),
        }
        return (
          <div className={`single-input${type === 'textarea' ? ' mb--30' : ''}`}>
            <label htmlFor={id}>{label}</label>
            {type === 'textarea' ? <textarea {...control} /> : <input type={type} {...control} />}
            {error && (
              <span id={`${id}-error`} className="field-error" role="alert">{error}</span>
            )}
          </div>
        )
      }}
    </form.Field>
  )

  return (
    <form
      className="form__content"
      action={INQUIRY_ACTION}
      method="POST"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        if (!isSpam(event.currentTarget)) void form.handleSubmit()
      }}
    >
      <div className="single-input-wrapper">{contactFields.map(renderField)}</div>
      {messageFields.map(renderField)}
      <FallbackFields subjectLine={subjectLine} />
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(isSubmitting) => (
          <button className="rts-btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
          </button>
        )}
      </form.Subscribe>
      <FormStatus state={state} />
    </form>
  )
}
