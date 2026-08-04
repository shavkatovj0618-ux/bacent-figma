import { useEffect, useRef, useState } from 'react'
import { Car, Users, Store, Gauge } from 'lucide-react'
import { BRANDS, STATS } from '../data/site'

const ICONS: Record<string, React.ElementType> = { car: Car, users: Users, store: Store, gauge: Gauge }

function useCountUp(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1)
          setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])

  return { ref, value }
}

function StatItem({ stat }: { stat: (typeof STATS)[number] }) {
  const Icon = ICONS[stat.icon]
  const { ref, value } = useCountUp(stat.value)
  return (
    <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-5 lg:text-left">
      <span className="mb-3 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 lg:mb-0">
        <Icon size={26} />
      </span>
      <div>
        <p className="text-3xl font-extrabold tracking-tight text-navy">
          <span ref={ref}>{value}</span>
          {stat.suffix}
        </p>
        <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>
      </div>
    </div>
  )
}

export function Stats() {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((s) => (
          <StatItem key={s.label} stat={s} />
        ))}
      </div>
      <div className="overflow-hidden border-t border-slate-100 py-6">
        <div className="flex w-max animate-marquee items-center gap-14 px-4">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} className="text-xl font-extrabold tracking-wide text-slate-300 transition hover:text-navy">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
