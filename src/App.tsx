import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Stats } from './components/Stats'
import { CarTypes } from './components/CarTypes'
import { Inventory } from './components/Inventory'
import { SellCar } from './components/SellCar'
import { WhyUs } from './components/WhyUs'
import { Team } from './components/Team'
import { Testimonials } from './components/Testimonials'
import { Blog } from './components/Blog'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { DEFAULT_FILTERS, type InventoryFilters } from './types'
import { scrollToId } from './utils'

export default function App() {
  const [filters, setFilters] = useState<InventoryFilters>({ ...DEFAULT_FILTERS })

  const handleSearch = (make: string, type: string, condition: string) => {
    setFilters((prev) => ({ ...prev, make, type, condition: condition as InventoryFilters['condition'] }))
    scrollToId('inventory')
  }

  const selectType = (type: string) => {
    setFilters((prev) => ({ ...prev, type }))
    scrollToId('inventory')
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <main>
        <Hero onSearch={handleSearch} />
        <Stats />
        <CarTypes active={filters.type} onSelect={selectType} />
        <Inventory filters={filters} onFiltersChange={setFilters} />
        <SellCar />
        <WhyUs />
        <Team />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
