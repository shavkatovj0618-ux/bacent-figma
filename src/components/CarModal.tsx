import { useEffect, useState } from 'react'
import { X, ShieldCheck, Phone, Star, Cog, Gauge, Fuel, Users, Calendar, CheckCircle2 } from 'lucide-react'
import type { Car } from '../data/site'
import { formatPrice } from '../utils'

interface CarModalProps {
  car: Car | null
  onClose: () => void
}

export function CarModal({ car, onClose }: CarModalProps) {
  const [requested, setRequested] = useState(false)

  useEffect(() => {
    if (!car) return
    setRequested(false)
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [car, onClose])

  if (!car) return null

  const specs = [
    { icon: Cog, label: 'Transmission', value: car.transmission },
    { icon: Gauge, label: 'Mileage', value: car.mileage },
    { icon: Fuel, label: 'Fuel', value: car.fuel },
    { icon: Users, label: 'Seats', value: String(car.seats) },
    { icon: Calendar, label: 'Year', value: String(car.year) },
  ]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-navy-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-3xl animate-fadeUp overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <div className="relative">
          <img src={car.image} alt={car.name} className="h-64 w-full object-cover sm:h-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              <span
                className={`mb-2 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                  car.condition === 'New' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-navy'
                }`}
              >
                {car.condition}
              </span>
              <h3 className="text-2xl font-extrabold text-white">{car.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-300">
                <Star size={14} className="fill-amber-400 text-amber-400" /> {car.rating} · {car.location}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold text-white">{formatPrice(car.price)}</p>
              {car.oldPrice && <p className="text-sm text-slate-400 line-through">{formatPrice(car.oldPrice)}</p>}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {specs.map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-3 text-center">
                <s.icon size={18} className="mx-auto text-brand-600" />
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">{s.label}</p>
                <p className="text-sm font-bold text-navy">{s.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h4 className="font-bold text-navy">What&apos;s included</h4>
            <ul className="mt-3 space-y-2.5">
              {['Certified 200-point inspection report', '1-year extended warranty included', 'Free first maintenance service', 'Secure payment & full legal support'].map(
                (f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-emerald-500" /> {f}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:+998712005544`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white transition hover:bg-navy-deep"
            >
              <Phone size={17} /> Call now
            </a>
            <button
              onClick={() => setRequested(true)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition ${
                requested
                  ? 'bg-emerald-500 text-white'
                  : 'bg-brand-600 text-white shadow-lg shadow-brand-600/30 hover:bg-brand-500'
              }`}
            >
              <ShieldCheck size={17} /> {requested ? 'Request sent!' : 'Request a test drive'}
            </button>
          </div>
          {requested && (
            <p className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700">
              Great choice! Our manager will call you back within 15 minutes. 🎉
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
