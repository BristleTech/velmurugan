/**
 * "Book a site visit" form shown in the Contact section.
 *
 * PREVIEW ONLY: the form validates the inputs in the browser and then shows a
 * thank-you message. Nothing is sent to a server or saved anywhere yet. To make it
 * real, replace the `setDone(true)` in `submit()` with a call to an API / server action.
 *
 * Validation is done by hand (the form has `noValidate`) so that error messages are
 * consistent across browsers and linked to their fields for screen readers.
 */
'use client'

import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { availablePlots, sizeLabel } from '@/lib/site'

// Text inputs, as [field name, visible label, input type, autocomplete hint, placeholder].
const fields = [
  ['name', 'Name', 'text', 'name', 'Your name'],
  ['phone', 'Phone', 'tel', 'tel', '98765 43210'],
  ['email', 'Email', 'email', 'email', 'you@example.com'],
] as const

/** Contact section form (preview only: validates, then shows a confirmation). */
export function VisitForm() {
  // Unique prefix for element ids, so ids never clash even if the form appears twice on a page.
  const prefix = useId()
  // Error message per field name; an empty object means "no errors".
  const [errors, setErrors] = useState<Record<string, string>>({})
  // true after a successful submit → show the thank-you message instead of the form.
  const [done, setDone] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault() // stop the browser's normal page-reloading form submit
    const data = new FormData(e.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const invalid: Record<string, string> = {}
    if (!value('name')) invalid.name = 'Please enter your name.'
    // Indian mobile: optional +91/91 prefix, then 10 digits starting with 6–9. Spaces, brackets and dashes are ignored.
    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(value('phone').replace(/[\s()-]/g, ''))) invalid.phone = 'Enter a valid Indian mobile number.'
    // Simple "something@something.something" email check.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) invalid.email = 'Enter a valid email address.'
    if (!value('size')) invalid.size = 'Choose a plot or select “Not sure yet”.'
    setErrors(invalid)
    // Move keyboard focus to the first invalid field; if everything is valid, show the confirmation.
    const first = Object.keys(invalid)[0]
    if (first) document.getElementById(`${prefix}-${first}`)?.focus()
    else setDone(true)
  }

  // Shared props for each input/select: name, id, required, and the accessibility attributes
  // that mark it invalid and point to its error message.
  const control = (name: string) => ({
    name,
    id: `${prefix}-${name}`,
    required: true,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${prefix}-${name}-error` : undefined,
  })
  // Renders the red error text under a field (or nothing if that field has no error).
  const error = (name: string) =>
    errors[name] && (
      <small id={`${prefix}-${name}-error`} className="text-xs font-medium tracking-normal text-[#9b2f1c] normal-case">
        {errors[name]}
      </small>
    )

  // ---- Success state ----
  // role="status" + focusing the box on mount makes screen readers announce the message.
  if (done)
    return (
      <div role="status" tabIndex={-1} ref={el => el?.focus()} className="grid gap-3 py-2">
        <p className="font-display text-2xl">Thank you for your interest.</p>
        <p className="text-sm text-muted">This is a preview. Your details were not sent or saved, and no visit was booked.</p>
        <button
          type="button"
          className="btn btn-clay justify-self-start"
          onClick={() => {
            setDone(false)
            setErrors({})
          }}
        >
          Start over
        </button>
      </div>
    )

  // ---- Form state ----
  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={submit} noValidate aria-labelledby={`${prefix}-title`}>
      <h3 id={`${prefix}-title`} className="mb-1 text-[1.7rem] sm:col-span-2">Book a site visit</h3>
      {/* Name / Phone / Email. Name spans the full width; phone and email sit side by side. */}
      {fields.map(([key, label, type, complete, placeholder]) => (
        <label key={key} className={`field ${key === 'name' ? 'sm:col-span-2' : ''}`}>
          {label} *
          <input type={type} autoComplete={complete} placeholder={placeholder} {...control(key)} />
          {error(key)}
        </label>
      ))}
      {/* Plot dropdown, built from the available plots in site.ts. The empty first option forces a choice. */}
      <label className="field">
        Plot of interest *
        <select defaultValue="" {...control('size')}>
          <option value="">Select a plot</option>
          {availablePlots.map(p => (
            <option key={p.number} value={p.number}>
              Plot {p.number} · {sizeLabel(p.size)} · {p.facing}
            </option>
          ))}
          <option>Not sure yet</option>
        </select>
        {error('size')}
      </label>
      {/* Optional free-text message (not validated). */}
      <label className="field sm:col-span-2">
        Message
        <textarea name="message" rows={2} />
      </label>
      <button type="submit" className="btn btn-clay mt-1 h-12 sm:col-span-2">
        Book a Site Visit
      </button>
      <p className="text-center text-xs text-muted sm:col-span-2">Preview only. No details are sent or stored.</p>
    </form>
  )
}
