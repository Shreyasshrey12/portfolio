import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/profile'
import { PageTransition } from '../components/PageTransition'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

interface FormState {
  fullName: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  fullName?: string
  email?: string
  subject?: string
  message?: string
}

const initialForm: FormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

export function Contact() {
  useDocumentTitle(
    'Contact | Shreyas D R',
    "Get in touch with Shreyas D R for Data Analyst, Python, and AI/ML opportunities."
  )

  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'mailto-opened' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error')
      setStatusMessage('Please fix the highlighted fields before sending.')
      return
    }

    const mailtoSubject = encodeURIComponent(form.subject.trim())
    const mailtoBody = encodeURIComponent(
      `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    const mailtoHref = `mailto:${profile.personalInfo.email}?subject=${mailtoSubject}&body=${mailtoBody}`

    window.location.href = mailtoHref
    setStatus('mailto-opened')
    setStatusMessage(
      `No direct email backend is configured, so your default email client has been opened with a pre-filled draft to ${profile.personalInfo.email}.`
    )
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-900">
            <MessageSquare className="h-3.5 w-3.5" />
            Contact
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Let&apos;s Build Something Great Together
          </h1>
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-900">
            Have an opportunity, an interesting project, or just want to connect? I&apos;d
            love to hear from you.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-semibold text-white">
                Direct Contact
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${profile.personalInfo.email}`}
                  className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Email</p>
                    <p className="mt-0.5 truncate text-sm font-medium text-slate-100">
                      {profile.personalInfo.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${profile.personalInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 transition-colors hover:border-blue-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">Phone</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      {profile.personalInfo.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 transition-colors hover:border-violet-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-slate-500">LinkedIn</p>
                    <p className="mt-0.5 truncate text-sm font-medium text-slate-100">
                      shreyas-d-r-283365292
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">Location</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      {profile.personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h2 className="font-display text-xl font-semibold text-white">
              Send a Message
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Fill out the form below to compose an email directly via your mail client.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-slate-200">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-200">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-200">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Opportunity / Project inquiry"
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'mailto-opened' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3.5 text-sm text-cyan-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
