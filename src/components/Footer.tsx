import { useState } from 'react'
import { Car, Facebook, Instagram, Linkedin, Twitter, Send, CheckCircle2 } from 'lucide-react'
import { NAV_LINKS, BRANDS } from '../data/site'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <footer className="bg-navy-darker text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Car size={22} strokeWidth={2.2} />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Auto<span className="text-brand-500">Vista</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              The smartest way to buy, sell and trade-in cars in Uzbekistan. Certified vehicles, transparent pricing and
              support that never sleeps.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 transition hover:bg-brand-600 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick links</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-brand-400">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Top brands</h4>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {BRANDS.slice(0, 8).map((b) => (
                <li key={b}>
                  <a href="#inventory" className="transition hover:text-brand-400">
                    {b}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Newsletter</h4>
            <p className="mt-5 text-sm leading-relaxed">Get weekly deals and market insights straight to your inbox.</p>
            {subscribed ? (
              <p className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-400">
                <CheckCircle2 size={17} /> Subscribed — welcome aboard!
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-5 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition focus:border-brand-500"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-500"
                >
                  <Send size={17} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} AutoVista. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#home" onClick={(e) => e.preventDefault()} className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#home" onClick={(e) => e.preventDefault()} className="transition hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
