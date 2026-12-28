import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import Overlay from './Overlay'
import ConfettiBurst from './ConfettiBurst'
import { categories, contact } from '../data/groupData'

const EMPTY = { name: '', email: '', organisation: '', interest: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'That email address looks incomplete.'
  if (!values.message.trim()) errors.message = 'Let us know how we can help.'
  return errors
}

export default function InquiryModal({ open, onClose }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const reduced = useReducedMotion()

  // Reset a moment after closing so the form doesn't flicker mid-exit.
  useEffect(() => {
    if (open) return
    const t = setTimeout(() => {
      setValues(EMPTY)
      setErrors({})
      setStatus('idle')
    }, 350)
    return () => clearTimeout(t)
  }, [open])

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    // Prototype only — no backend is wired up for this assignment.
    setTimeout(() => setStatus('sent'), 850)
  }

  return (
    <Overlay open={open} onClose={onClose} title="Contact the group" side="center">
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className="relative py-6 text-center"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {!reduced && <ConfettiBurst />}

            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-violet/40 text-violet">
              <Check size={22} strokeWidth={1.8} />
            </span>
            <h3 className="mt-6 display text-3xl">Thank you.</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Your enquiry has been recorded. A member of the Praya Holding team will respond to{' '}
              <span className="text-mist">{values.email}</span> shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-violet px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-violet-deep"
            >
              Close
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="display text-3xl leading-tight">
              Start a conversation.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Tell us which part of the group you need, and we will route your enquiry to the
              right company.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <Field
                id="inq-name"
                label="Full name"
                value={values.name}
                onChange={update('name')}
                error={errors.name}
                autoComplete="name"
              />
              <Field
                id="inq-email"
                label="Email address"
                type="email"
                value={values.email}
                onChange={update('email')}
                error={errors.email}
                autoComplete="email"
              />
              <Field
                id="inq-org"
                label="Organisation (optional)"
                value={values.organisation}
                onChange={update('organisation')}
                autoComplete="organization"
              />

              <div>
                <label htmlFor="inq-interest" className="block text-[11px] uppercase tracking-label text-muted">
                  Area of interest
                </label>
                <select
                  id="inq-interest"
                  value={values.interest}
                  onChange={update('interest')}
                  className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-mist transition-colors focus:border-violet"
                >
                  <option value="">General enquiry</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-[11px] uppercase tracking-label text-muted">
                  Message
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'inq-message-error' : undefined}
                  className={`mt-2 w-full resize-none rounded-xl border bg-surface px-4 py-3 text-sm text-mist transition-colors focus:border-violet ${
                    errors.message ? 'border-danger' : 'border-line'
                  }`}
                />
                {errors.message && (
                  <p id="inq-message-error" className="mt-2 text-xs text-danger">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-violet px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-violet-deep disabled:opacity-70"
              >
                {status === 'sending' && <Loader2 size={15} className="animate-spin" />}
                {status === 'sending' ? 'Sending' : 'Send enquiry'}
              </button>

              <p className="text-center text-xs text-muted">
                Or email us directly at{' '}
                <a href={`mailto:${contact.email}`} className="text-mist underline underline-offset-2">
                  {contact.email}
                </a>
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </Overlay>
  )
}

function Field({ id, label, error, type = 'text', ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] uppercase tracking-label text-muted">
        {label}
      </label>
      <input
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-xl border bg-surface px-4 py-3 text-sm text-mist transition-colors focus:border-violet ${
          error ? 'border-danger' : 'border-line'
        }`}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
