import { useMemo, useState } from 'react'
import {
  Search,
  MapPin,
  Star,
  Heart,
  Cog,
  Gauge,
  Fuel,
  Users,
  ArrowRight,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react'
import { BRANDS, CAR_TYPES, CARS, type Car } from '../data/site'
import type { InventoryFilters } from '../types'
import { formatPrice } from '../utils'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { CarModal } from './CarModal'

interface InventoryProps {
  filters: InventoryFilters
  onFiltersChange: (f: InventoryFilters) => void
}

const PRICE_RANGES: { value: string; label: string; test: (p: number) => boolean }[] = [
  { value: '', label: 'Any price', test: () => true },
  { value: '0-20000', label: 'Under $20k', test: (p) => p < 20000 },
  { value: '20000-50000', label: '$20k – $50k', test: (p) => p >= 20000 && p <= 50000 },
  { value: '50000-100000', label: '$50k – $100k', test: (p) => p > 50000 && p <= 100000 },
  { value: '100000+', label: '$100k+', test: (p) => p > 100000 },
]

const selectCls =
  'rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-navy outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
const selectWide = selectCls + ' w-full'

export function Inventory({ filters, onFiltersChange }: InventoryProps) {
  const [selected, setSelected] = useState<Car | null>(null)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  const set = (patch: Partial<InventoryFilters>) => onFiltersChange({ ...filters, ...patch })

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    const list = CARS.filter((c) => {
      if (filters.make && c.brand !== filters.make) return false
      if (filters.type && c.type !== filters.type) return false
      if (filters.condition && c.condition !== filters.condition) return false
      const range = PRICE_RANGES.find((r) => r.value === filters.priceRange) ?? PRICE_RANGES[0]
      if (!range.test(c.price)) return false
      if (q && !`${c.name} ${c.brand} ${c.location}`.toLowerCase().includes(q)) return false
      return true
    })
    switch (filters.sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price)
      case 'year-desc':
        return [...list].sort((a, b) => b.year - a.year)
      case 'rating-desc':
        return [...list].sort((a, b) => b.rating - a.rating)
      default:
        return list
    }
  }, [filters])

  const toggleFav = (id: number) =>
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const reset = () => onFiltersChange({ ...filters, make: '', type: '', condition: '', priceRange: '', query: '' })

  const activeCount =
    (filters.make ? 1 : 0) +
    (filters.type ? 1 : 0) +
    (filters.condition ? 1 : 0) +
    (filters.priceRange ? 1 : 0)

  return (
    <section id="inventory" className="scroll-mt-24 bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inventory"
          title="Featured vehicles"
          subtitle="Every car below is certified, inspected and ready to drive home today."
        />

        {/* Toolbar */}
        <Reveal className="mt-10 rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
          <div className="grid gap-3 lg:grid-cols-12">
            <label className="relative lg:col-span-4">
              <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={filters.query}
                onChange={(e) => set({ query: e.target.value })}
                placeholder="Search brand, model, city…"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-navy outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </label>
            <label className="lg:col-span-2">
              <select value={filters.make} onChange={(e) => set({ make: e.target.value })} className={selectWide}>
                <option value="">All makes</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <label className="lg:col-span-2">
              <select value={filters.type} onChange={(e) => set({ type: e.target.value })} className={selectWide}>
                <option value="">All types</option>
                {CAR_TYPES.map((t) => (
                  <option key={t.label} value={t.label}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="lg:col-span-2">
              <select
                value={filters.condition}
                onChange={(e) => set({ condition: e.target.value as InventoryFilters['condition'] })}
                className={selectWide}
              >
                <option value="">All conditions</option>
                <option value="New">New</option>
                <option value="Used">Used</option>
              </select>
            </label>
            <label className="lg:col-span-2">
              <select value={filters.priceRange} onChange={(e) => set({ priceRange: e.target.value })} className={selectWide}>
                {PRICE_RANGES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <p className="inline-flex items-center gap-2 text-sm text-slate-500">
              <SlidersHorizontal size={15} className="text-brand-600" />
              Showing <span className="font-bold text-navy">{results.length}</span> of {CARS.length} cars
              {activeCount > 0 && (
                <button onClick={reset} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">
                  <RotateCcw size={13} /> Reset ({activeCount})
                </button>
              )}
            </p>
            <label className="flex items-center gap-2 text-sm text-slate-500">
              Sort by
              <select value={filters.sort} onChange={(e) => set({ sort: e.target.value as InventoryFilters['sort'] })} className={selectCls}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Newest first</option>
                <option value="rating-desc">Top rated</option>
              </select>
            </label>
          </div>
        </Reveal>

        {/* Grid */}
        {results.length > 0 ? (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((c, i) => (
              <Reveal key={c.id} delay={(i % 4) * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={c.image}
                      alt={c.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white ${
                        c.condition === 'New' ? 'bg-emerald-500' : 'bg-amber-400 text-navy'
                      }`}
                    >
                      {c.condition}
                    </span>
                    <button
                      onClick={() => toggleFav(c.id)}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur transition hover:scale-110"
                      aria-label="Add to favorites"
                    >
                      <Heart
                        size={17}
                        className={favorites.has(c.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}
                      />
                    </button>
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-navy-deep/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                      <Star size={12} className="fill-amber-400 text-amber-400" /> {c.rating}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug text-navy transition group-hover:text-brand-600">
                      {c.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-400">
                      <MapPin size={12} /> {c.location} · {c.brand}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-y border-slate-100 py-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Cog size={13} className="text-slate-400" /> {c.transmission}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Gauge size={13} className="text-slate-400" /> {c.mileage}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Fuel size={13} className="text-slate-400" /> {c.fuel}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={13} className="text-slate-400" /> {c.seats} seats
                      </span>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-xl font-extrabold text-navy">{formatPrice(c.price)}</p>
                        {c.oldPrice && <p className="text-xs text-slate-400 line-through">{formatPrice(c.oldPrice)}</p>}
                      </div>
                      <button
                        onClick={() => setSelected(c)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-4 py-2.5 text-sm font-bold text-brand-600 transition hover:bg-brand-600 hover:text-white"
                      >
                        Details <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-10 rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
            <p className="text-5xl">🔍</p>
            <h3 className="mt-4 text-xl font-bold text-navy">No cars match your filters</h3>
            <p className="mt-2 text-sm text-slate-500">Try removing some filters to see more vehicles.</p>
            <button
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-500"
            >
              <RotateCcw size={16} /> Clear all filters
            </button>
          </Reveal>
        )}
      </div>

      <CarModal car={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
