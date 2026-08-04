import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = TESTIMONIALS.length

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearInterval(t)
  }, [count])

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count)

  return (
    <section id="testimonials" className="relative scroll-mt-24 overflow-hidden bg-navy-deep py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[130px]" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Testimonials"
          title="Loved by thousands of drivers"
          subtitle="Real stories from real customers across Uzbekistan."
        />

        <Reveal className="relative mt-14">
          <Quote size={72} className="mx-auto text-brand-600/30" />
          <div className="mt-4 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="w-full shrink-0 px-2 text-center sm:px-10">
                  <div className="flex justify-center gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={18} className={j < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'} />
                    ))}
                  </div>
                  <blockquote className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 flex items-center justify-center gap-4">
                    <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full border-2 border-brand-500 object-cover" />
                    <div className="text-left">
                      <p className="font-bold text-white">{t.name}</p>
                      <p className="text-sm text-slate-400">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <button
            onClick={() => go(-1)}
            className="absolute -left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-brand-600 sm:flex"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => go(1)}
            className="absolute -right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-brand-600 sm:flex"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>

          <div className="mt-9 flex justify-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-brand-500' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
