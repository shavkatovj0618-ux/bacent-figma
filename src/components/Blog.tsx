import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { BLOG_POSTS } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Blog() {
  return (
    <section id="blog" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Blog & news"
          title="Latest from the AutoVista blog"
          subtitle="Expert tips, market news and guides to help you make smarter car decisions."
        />
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {BLOG_POSTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <a
                href="#blog"
                onClick={(e) => e.preventDefault()}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-lg"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={13} /> {p.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} /> {p.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 flex-1 text-lg font-bold leading-snug text-navy transition group-hover:text-brand-600">
                    {p.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600">
                    Read more <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
