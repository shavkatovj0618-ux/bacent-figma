import { useState } from 'react'
import { Search, MapPin, Star, ShieldCheck, Users } from 'lucide-react'
import { BRANDS, CAR_TYPES, CARS } from '../data/site'

interface HeroProps {
  onSearch: (make: string, type: string, condition: string) => void
}

const CONDITIONS = ['Any', 'New', 'Used']

export function Hero({ onSearch }: HeroProps) {
  const [make, setMake] = useState('')
  const [type, setType] = useState('')
  const [condition, setCondition] = useState('Any')
  const heroCar = CARS[0]

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(make, type, condition === 'Any' ? '' : condition)
  }

  return (
    <section id="home" className="relative overflow-hidden bg-navy-deep pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-brand-600/25 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:54px_54px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-400 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            Uzbekistan&apos;s #1 Car Marketplace
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
            Find Your{' '}
            <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">
              Perfect Car
            </span>{' '}
            Today
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
            Browse 50,000+ certified vehicles, compare prices and drive home in your dream car — with transparent
            pricing and full warranty on every single deal.
          </p>

          <form
            onSubmit={submit}
            className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Make</span>
                <select
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-navy-deep px-3 py-3 text-sm font-medium text-white outline-none transition focus:border-brand-500"
                >
                  <option value="" className="text-navy">All Makes</option>
                  {BRANDS.map((b) => (
                    <option key={b} value={b} className="text-navy">
                      {b}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Type</span>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-navy-deep px-3 py-3 text-sm font-medium text-white outline-none transition focus:border-brand-500"
                >
                  <option value="" className="text-navy">All Types</option>
                  {CAR_TYPES.map((t) => (
                    <option key={t.label} value={t.label} className="text-navy">
                      {t.emoji} {t.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Condition
                </span>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-navy-deep px-3 py-3 text-sm font-medium text-white outline-none transition focus:border-brand-500"
                >
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c} className="text-navy">
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/40 transition hover:bg-brand-500 active:scale-[0.99]"
            >
              <Search size={18} /> Search Cars
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Star size={16} className="fill-amber-400 text-amber-400" /> 4.9 average rating
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-400" /> 200-point inspection
            </span>
            <span className="inline-flex items-center gap-2">
              <Users size={16} className="text-brand-400" /> 10M+ happy customers
            </span>
          </div>
        </div>

        <div className="relative hidden animate-fadeUp lg:block" style={{ animationDelay: '150ms' }}>
          <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-brand-600/40 to-indigo-500/30 blur-2xl" />
          <img
            src={heroCar.image}
            alt={heroCar.name}
            className="aspect-[4/3] w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-6 flex animate-floaty items-center gap-4 rounded-2xl border border-white/10 bg-white/95 p-4 shadow-2xl backdrop-blur">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <ShieldCheck size={24} />
            </span>
            <div>
              <p className="text-sm font-bold text-navy">Certified</p>
              <p className="text-xs text-slate-500">200-point inspected</p>
            </div>
          </div>
          <div
            className="absolute -right-4 top-8 flex animate-floaty items-center gap-3 rounded-2xl border border-white/10 bg-white/95 p-4 shadow-2xl backdrop-blur"
            style={{ animationDelay: '1.2s' }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <MapPin size={24} />
            </span>
            <div>
              <p className="text-sm font-bold text-navy">Tashkent</p>
              <p className="text-xs text-slate-500">Free delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
