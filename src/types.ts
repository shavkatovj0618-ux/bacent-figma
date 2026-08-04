export interface InventoryFilters {
  make: string
  type: string
  condition: '' | 'New' | 'Used'
  priceRange: string
  query: string
  sort: 'featured' | 'price-asc' | 'price-desc' | 'year-desc' | 'rating-desc'
}

export const DEFAULT_FILTERS: InventoryFilters = {
  make: '',
  type: '',
  condition: '',
  priceRange: '',
  query: '',
  sort: 'featured',
}
