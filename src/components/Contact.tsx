import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-navy placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100'

const INFO = [
  { icon: MapPin, label: 'Visit us', value: '14 Amir Temur Avenue, Tashkent 100000' },
  { icon: Phone, label: 'Call us', value: '+998 71 200 55 44' },
  { icon: Mail, label: 'Email us', value: 'hello@autovista.uz' },
  { icon: Clock, label: 'Working hours', value: 'Mon – Sat: 9:00 – 19:00' },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's get you on the road"
          subtitle="Questions about financing, trade-ins or a specific car? Our team is here to help."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            {INFO.map((c, i) => (
              <Reveal key={c.label} delay={i * 80}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-lg">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <c.icon size={22} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{c.label}</p>
                    <p className="mt-1 font-semibold text-navy">{c.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="h-full rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-9">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={44} />
                  </span>
                  <h3 className="mt-6 text-2xl font-extrabold text-navy">Message sent! ✉️</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
                    Thanks for reaching out. A member of our team will reply within one business day.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-8 rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-navy transition hover:bg-slate-50"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Full name" className={inputCls} />
                  <input required type="email" placeholder="Email address" className={inputCls} />
                  <input required type="tel" placeholder="Phone number" className={inputCls} />
                  <input required placeholder="Subject" className={inputCls} />
                  <textarea required placeholder="How can we help you?" rows={5} className={`${inputCls} resize-none sm:col-span-2`} />
                  <button
                    type="submit"
                    className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500 active:scale-[0.99]"
                  >
                    <Send size={16} /> Send message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
