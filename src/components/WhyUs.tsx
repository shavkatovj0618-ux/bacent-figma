import { BadgeCheck, Tag, ShieldCheck, Lock } from 'lucide-react'
import { WHY_US } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const ICONS: Record<string, React.ElementType> = {
  'badge-check': BadgeCheck,
  tag: Tag,
  'shield-check': ShieldCheck,
  lock: Lock,
}

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why AutoVista"
          title="The smartest way to buy a car"
          subtitle="We combine technology, certified inspections and transparent pricing to make car buying effortless."
        />
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w, i) => {
            const Icon = ICONS[w.icon]
            return (
              <Reveal key={w.title} delay={i * 100}>
                <div className="group h-full rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-brand-100 hover:shadow-card-lg">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy">{w.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500">{w.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
