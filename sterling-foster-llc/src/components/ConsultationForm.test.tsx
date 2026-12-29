import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { ConsultationForm } from './ConsultationForm'

const fetchMock = vi.fn()
beforeEach(() => vi.stubGlobal('fetch', fetchMock))
afterEach(() => {
  cleanup()
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

async function fillAndSubmit() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Name'), 'Ada')
  await user.type(screen.getByLabelText('Email Address'), 'ada@example.com')
  await user.type(screen.getByLabelText('Subject'), 'Audit')
  await user.type(screen.getByLabelText('Message'), 'Hello')
  await user.click(screen.getByRole('button', { name: 'Submit Inquiry' }))
}

test('shows errors and sends nothing when required fields are empty', async () => {
  render(<ConsultationForm page="contact page" />)
  await userEvent.click(screen.getByRole('button', { name: 'Submit Inquiry' }))
  expect((await screen.findAllByRole('alert')).map((el) => el.textContent)).toEqual([
    'Name is required.',
    'Email address is required.',
    'Subject is required.',
    'Message is required.',
  ])
  expect(fetchMock).not.toHaveBeenCalled()
})

test('sends the inquiry, confirms, and clears the form', async () => {
  fetchMock.mockResolvedValue(Response.json({ success: 'true' }))
  render(<ConsultationForm page="contact page" />)
  await fillAndSubmit()
  expect(await screen.findByText(/sent successfully/)).toBeTruthy()
  expect(JSON.parse(fetchMock.mock.calls[0]![1].body)).toMatchObject({
    name: 'Ada',
    email: 'ada@example.com',
    subject: 'Audit',
    message: 'Hello',
    _subject: expect.stringContaining('contact page'),
  })
  expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe('')
})

test('keeps the input and reports failure when the service rejects with a 200', async () => {
  fetchMock.mockResolvedValue(Response.json({ success: 'false', message: 'nope' }))
  render(<ConsultationForm page="contact page" />)
  await fillAndSubmit()
  expect(await screen.findByText(/Something went wrong/)).toBeTruthy()
  expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe('Ada')
})

test('drops submissions that fill the honeypot', async () => {
  const { container } = render(<ConsultationForm page="contact page" />)
  container.querySelector<HTMLInputElement>('[name=_honey]')!.value = 'bot'
  await fillAndSubmit()
  expect(fetchMock).not.toHaveBeenCalled()
})
