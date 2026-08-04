import { CAR_TYPES } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

interface CarTypesProps {
  active: string
  onSelect: (type: string) => void
}

const chip = (active: boolean) =>
  `inline-flex items-center gap-2.5 rounded-2xl border px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${
    active
      ? 'border-brand-600 bg-brand-600 text-white shadow-lg shadow-brand-600/30 scale-[1.04]'
      : 'border-slate-200 bg-white text-slate-600 hover:border-brand-400 hover:text-brand-600 hover:-translate-y-0.5'
  }`

export function CarTypes({ active, onSelect }: CarTypesProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse by type"
          title="What are you looking for?"
          subtitle="Pick a body style and instantly see matching cars in our inventory."
        />
        <Reveal className="mt-10 flex flex-wrap justify-center gap-4">
          <button onClick={() => onSelect('')} className={chip(active === '')}>
            ✦ All Cars
          </button>
          {CAR_TYPES.map((t) => (
            <button key={t.label} onClick={() => onSelect(t.label)} className={chip(active === t.label)}>
              <span className="text-xl">{t.emoji}</span> {t.label}
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
