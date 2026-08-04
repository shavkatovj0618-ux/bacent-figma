import { useEffect, useState } from 'react'
import { Car, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/site'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkCls = scrolled ? 'text-slate-600 hover:text-brand-600' : 'text-slate-300 hover:text-white'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-white/90 shadow-lg shadow-navy/5 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
            <Car size={22} strokeWidth={2.2} />
          </span>
          <span className={`text-xl font-extrabold tracking-tight ${scrolled || open ? 'text-navy' : 'text-white'}`}>
            Auto<span className="text-brand-500">Vista</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={`text-sm font-medium transition-colors ${linkCls}`}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              scrolled || open ? 'text-navy hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
          >
            Sign In
          </a>
          <a
            href="#sell"
            className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
          >
            Get Started
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`rounded-lg p-2 lg:hidden ${scrolled || open ? 'text-navy' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#sell"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-xl bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}
