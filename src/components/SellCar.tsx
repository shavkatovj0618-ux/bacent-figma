import { useState } from 'react'
import { BadgeCheck, TrendingUp, Zap, Phone, CheckCircle2 } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const inputCls =
  'w-full rounded-xl border border-white/10 bg-navy-deep px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition focus:border-brand-500'

export function SellCar() {
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const perks = [
    { icon: Zap, title: 'Sell in 48 hours', text: 'Your car gets thousands of buyers the moment you list it.' },
    { icon: TrendingUp, title: 'Get the best price', text: 'AI-powered valuation ensures you never undersell.' },
    { icon: BadgeCheck, title: 'We handle everything', text: 'Paperwork, inspections and payment — all on us.' },
  ]

  return (
    <section id="sell" className="relative scroll-mt-24 overflow-hidden bg-navy-deep py-24">
      <div className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            align="left"
            dark
            eyebrow="Sell your car"
            title="Turn your car into cash — fast"
            subtitle="List your vehicle for free and reach 50,000+ verified buyers today. No hidden fees, no pressure, no hassle."
          />
          <div className="mt-10 space-y-6">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600/20 text-brand-400">
                  <p.icon size={22} />
                </span>
                <div>
                  <h3 className="font-bold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200} className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Phone size={22} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Call us directly</p>
              <a href="tel:+998712005544" className="text-lg font-extrabold text-white transition hover:text-brand-400">
                +998 71 200 55 44
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
            {sent ? (
              <div className="flex flex-col items-center py-14 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 size={44} />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-white">Request received! 🎉</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                  Our team will call you within 15 minutes to confirm your listing details and schedule a free
                  inspection.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 rounded-xl border border-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Submit another car
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-extrabold text-white">Get a free valuation</h3>
                <p className="mt-1.5 text-sm text-slate-400">Fill in the form and we&apos;ll get back to you shortly.</p>
                <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Full name" className={inputCls} />
                  <input required type="tel" placeholder="Phone number" className={inputCls} />
                  <input required type="email" placeholder="Email address" className={inputCls} />
                  <select required defaultValue="" className={inputCls}>
                    <option value="" disabled>
                      Car brand
                    </option>
                    {['Toyota', 'BMW', 'Mercedes-Benz', 'Audi', 'Tesla', 'Ford', 'Porsche', 'Honda', 'Other'].map((b) => (
                      <option key={b} value={b} className="text-navy">
                        {b}
                      </option>
                    ))}
                  </select>
                  <input required placeholder="Model" className={inputCls} />
                  <input required type="number" placeholder="Year (e.g. 2022)" min={1990} max={2026} className={inputCls} />
                  <input required type="number" placeholder="Expected price ($)" min={0} className={`${inputCls} sm:col-span-2`} />
                  <textarea
                    placeholder="Tell us about your car (mileage, condition, extras…)"
                    rows={3}
                    className={`${inputCls} resize-none sm:col-span-2`}
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/40 transition hover:bg-brand-500 active:scale-[0.99]"
                  >
                    Submit my car
                  </button>
                </form>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
