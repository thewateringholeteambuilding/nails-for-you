import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { MapPin, Phone, Clock, Send } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
  company_website: string
}

const INITIAL: FormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  company_website: '',
}

const SERVICE_HINTS: Record<string, string> = {
  manicure: 'Helpful to mention: regular or gel polish preference, any nail concerns.',
  pedicure: 'Helpful to mention: any foot sensitivity, callus concerns, or polish preference.',
  'gel-nails': 'Helpful to mention: preferred shape and length, any color ideas.',
  acrylics: 'Helpful to mention: desired shape (coffin, almond, stiletto, square), length, and color.',
  'nail-art': 'Helpful to mention: reference photos, number of nails with art, and complexity level.',
  'dip-powder': 'Helpful to mention: preferred color or finish (matte, shimmer, glitter).',
  other: 'Tell us what you have in mind and we will recommend the right service.',
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(INITIAL)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  function update(field: keyof FormData, value: string) {
    setForm({ ...form, [field]: value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (form.company_website) return

    setStatus('sending')
    // In production this would POST to a Cloudflare Worker
    setTimeout(() => setStatus('sent'), 1200)
  }

  const hint = SERVICE_HINTS[form.service] || ''

  return (
    <>
      <Helmet>
        <title>Contact | Nails For You, Greenville SC</title>
        <meta name="description" content="Contact Nails For You in Greenville, South Carolina. Call (864) 288-8058 or send us a message. Walk-ins welcome. 1175 Woods Crossing Rd #3." />
      </Helmet>

      <main id="main" tabIndex={-1} className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-14">
            <p className="font-accent text-terra text-lg mb-2">Get in Touch</p>
            <h1 className="font-display text-4xl md:text-5xl text-ink mb-4">
              Your next set starts here.
            </h1>
            <p className="text-ink-muted max-w-lg mx-auto">
              Walk-ins welcome for most services. For nail art or groups of three or more, call ahead.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-10">
            {/* Contact info */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin size={18} className="text-terra mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Location</p>
                    <p className="text-ink-muted text-sm">1175 Woods Crossing Rd #3<br />Greenville, SC 29607</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 mb-4">
                  <Phone size={18} className="text-terra mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Phone</p>
                    <a href="tel:+18642888058" className="text-terra text-sm hover:text-terra-dark transition-colors">
                      (864) 288-8058
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-terra mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-ink text-sm">Hours</p>
                    <p className="text-ink-muted text-sm">Mon-Sat: 9:30am - 7:30pm</p>
                    <p className="text-ink-muted text-sm">Sun: 11:00am - 5:00pm</p>
                  </div>
                </div>
              </div>

              <div className="aspect-video rounded-xl overflow-hidden shadow-md">
                <iframe
                  src="https://maps.google.com/maps?q=1175+Woods+Crossing+Rd+%233+Greenville+SC+29607&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Nails For You location"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                <h2 className="font-display text-xl text-ink mb-6">Send Us a Message</h2>

                {/* Honeypot */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="company_website">Company website</label>
                  <input
                    type="text"
                    id="company_website"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company_website}
                    onChange={(e) => update('company_website', e.target.value)}
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">Name</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className="w-full px-4 py-2.5 bg-cream border border-ink/10 rounded-lg text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">Email</label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        className="w-full px-4 py-2.5 bg-cream border border-ink/10 rounded-lg text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra transition-colors"
                        placeholder="you@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-ink mb-1">Phone (optional)</label>
                      <input
                        type="tel"
                        id="phone"
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        className="w-full px-4 py-2.5 bg-cream border border-ink/10 rounded-lg text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra transition-colors"
                        placeholder="(864) 555-0100"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-ink mb-1">Service interested in</label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => update('service', e.target.value)}
                      className="w-full px-4 py-2.5 bg-cream border border-ink/10 rounded-lg text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="manicure">Classic Manicure</option>
                      <option value="pedicure">Spa Pedicure</option>
                      <option value="gel-nails">Gel Nails</option>
                      <option value="acrylics">Acrylics</option>
                      <option value="nail-art">Custom Nail Art</option>
                      <option value="dip-powder">Dip Powder</option>
                      <option value="other">Something else</option>
                    </select>
                    {hint && (
                      <p className="text-xs text-ink-muted mt-1.5 pl-1">{hint}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-ink mb-1">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      className="w-full px-4 py-2.5 bg-cream border border-ink/10 rounded-lg text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra transition-colors resize-none"
                      placeholder="Tell us what you have in mind"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending' || status === 'sent'}
                    className="w-full flex items-center justify-center gap-2 bg-terra text-white py-3 rounded-full font-semibold text-sm hover:bg-terra-dark transition-colors disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent!' : (
                      <>
                        <Send size={14} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>

                <div role="status" aria-live="polite" className="mt-3">
                  {status === 'sent' && (
                    <p className="text-sage text-sm text-center font-medium">
                      Thank you! We will get back to you within one business day.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="text-red-600 text-sm text-center font-medium">
                      Something went wrong. Please call us at (864) 288-8058.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
