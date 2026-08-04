import { Linkedin, Twitter, Mail } from 'lucide-react'
import { TEAM } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our team"
          title="The people behind the wheel"
          subtitle="A passionate team of automotive experts dedicated to giving you a world-class experience."
        />
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 100}>
              <div className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-lg">
                <div className="relative overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
                    <div className="mb-5 flex gap-2.5">
                      {[Linkedin, Twitter, Mail].map((Icon, j) => (
                        <a
                          key={j}
                          href="#team"
                          onClick={(e) => e.preventDefault()}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-brand-600"
                        >
                          <Icon size={16} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-bold text-navy">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-600">{m.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
