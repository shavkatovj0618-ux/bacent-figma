export interface Car {
  id: number
  name: string
  year: number
  price: number
  oldPrice?: number
  image: string
  condition: 'New' | 'Used'
  type: string
  transmission: string
  mileage: string
  fuel: string
  seats: number
  brand: string
  rating: number
  location: string
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Inventory', href: '#inventory' },
  { label: 'Sell Your Car', href: '#sell' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Team', href: '#team' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const CAR_TYPES = [
  { label: 'SUV', emoji: '🚙' },
  { label: 'Sedan', emoji: '🚗' },
  { label: 'Coupe', emoji: '🏎️' },
  { label: 'Truck', emoji: '🚚' },
  { label: 'Van', emoji: '🚐' },
  { label: 'Electric', emoji: '⚡' },
]

export const STATS = [
  { value: 50, suffix: 'K+', label: 'Cars Listed', icon: 'car' },
  { value: 10, suffix: 'M+', label: 'Happy Customers', icon: 'users' },
  { value: 500, suffix: '+', label: 'Trusted Dealers', icon: 'store' },
  { value: 200, suffix: 'M+', label: 'Kilometers Driven', icon: 'gauge' },
]

export const CARS: Car[] = [
  {
    id: 1,
    name: 'Porsche 911 Carrera',
    year: 2023,
    price: 142500,
    oldPrice: 152000,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format&fit=crop',
    condition: 'New',
    type: 'Coupe',
    transmission: 'Automatic',
    mileage: '18 km',
    fuel: 'Petrol',
    seats: 2,
    brand: 'Porsche',
    rating: 4.9,
    location: 'Tashkent',
  },
  {
    id: 2,
    name: 'Ford Mustang GT',
    year: 2022,
    price: 68500,
    oldPrice: 72000,
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=80&auto=format&fit=crop',
    condition: 'Used',
    type: 'Coupe',
    transmission: 'Manual',
    mileage: '24 500 km',
    fuel: 'Petrol',
    seats: 4,
    brand: 'Ford',
    rating: 4.8,
    location: 'Samarkand',
  },
  {
    id: 3,
    name: 'Chevrolet Corvette',
    year: 2023,
    price: 97600,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80&auto=format&fit=crop',
    condition: 'New',
    type: 'Coupe',
    transmission: 'Automatic',
    mileage: '40 km',
    fuel: 'Petrol',
    seats: 2,
    brand: 'Chevrolet',
    rating: 4.9,
    location: 'Tashkent',
  },
  {
    id: 4,
    name: 'Tesla Model S',
    year: 2023,
    price: 112000,
    oldPrice: 118000,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900&q=80&auto=format&fit=crop',
    condition: 'New',
    type: 'Electric',
    transmission: 'Automatic',
    mileage: '25 km',
    fuel: 'Electric',
    seats: 5,
    brand: 'Tesla',
    rating: 4.9,
    location: 'Bukhara',
  },
  {
    id: 5,
    name: 'BMW M4 Competition',
    year: 2022,
    price: 88500,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80&auto=format&fit=crop',
    condition: 'Used',
    type: 'Coupe',
    transmission: 'Automatic',
    mileage: '31 000 km',
    fuel: 'Petrol',
    seats: 4,
    brand: 'BMW',
    rating: 4.8,
    location: 'Tashkent',
  },
  {
    id: 6,
    name: 'Land Rover Defender',
    year: 2023,
    price: 96500,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=80&auto=format&fit=crop',
    condition: 'New',
    type: 'SUV',
    transmission: 'Automatic',
    mileage: '30 km',
    fuel: 'Diesel',
    seats: 5,
    brand: 'Land Rover',
    rating: 4.7,
    location: 'Namangan',
  },
  {
    id: 7,
    name: 'Audi RS7 Sportback',
    year: 2022,
    price: 124000,
    oldPrice: 130000,
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=900&q=80&auto=format&fit=crop',
    condition: 'Used',
    type: 'Sedan',
    transmission: 'Automatic',
    mileage: '18 700 km',
    fuel: 'Petrol',
    seats: 5,
    brand: 'Audi',
    rating: 4.9,
    location: 'Tashkent',
  },
  {
    id: 8,
    name: 'Mercedes-Benz G63',
    year: 2023,
    price: 189000,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=900&q=80&auto=format&fit=crop',
    condition: 'New',
    type: 'SUV',
    transmission: 'Automatic',
    mileage: '15 km',
    fuel: 'Petrol',
    seats: 5,
    brand: 'Mercedes-Benz',
    rating: 5.0,
    location: 'Tashkent',
  },
  {
    id: 9,
    name: 'Toyota RAV4 Hybrid',
    year: 2022,
    price: 43500,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80&auto=format&fit=crop',
    condition: 'Used',
    type: 'SUV',
    transmission: 'Automatic',
    mileage: '42 000 km',
    fuel: 'Hybrid',
    seats: 5,
    brand: 'Toyota',
    rating: 4.7,
    location: 'Andijan',
  },
  {
    id: 10,
    name: 'Chevrolet Silverado',
    year: 2021,
    price: 58700,
    image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=900&q=80&auto=format&fit=crop',
    condition: 'Used',
    type: 'Truck',
    transmission: 'Automatic',
    mileage: '39 500 km',
    fuel: 'Petrol',
    seats: 5,
    brand: 'Chevrolet',
    rating: 4.6,
    location: 'Fergana',
  },
  {
    id: 11,
    name: 'Volkswagen Transporter',
    year: 2022,
    price: 46800,
    image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=900&q=80&auto=format&fit=crop',
    condition: 'Used',
    type: 'Van',
    transmission: 'Manual',
    mileage: '27 000 km',
    fuel: 'Diesel',
    seats: 9,
    brand: 'Volkswagen',
    rating: 4.5,
    location: 'Tashkent',
  },
  {
    id: 12,
    name: 'Nissan Leaf',
    year: 2023,
    price: 32900,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&q=80&auto=format&fit=crop',
    condition: 'New',
    type: 'Electric',
    transmission: 'Automatic',
    mileage: '10 km',
    fuel: 'Electric',
    seats: 5,
    brand: 'Nissan',
    rating: 4.6,
    location: 'Tashkent',
  },
]

export const BRANDS = [
  'Toyota',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Tesla',
  'Ford',
  'Porsche',
  'Honda',
]

export const WHY_US = [
  {
    icon: 'badge-check',
    title: 'Certified Vehicles',
    text: 'Every car passes a strict 200-point inspection by certified mechanics before it is listed.',
  },
  {
    icon: 'tag',
    title: 'Best Price Guarantee',
    text: 'Transparent pricing with no hidden fees. Get the best market value for every vehicle.',
  },
  {
    icon: 'shield-check',
    title: 'Warranty & Support',
    text: 'Enjoy up to 2 years of extended warranty and round-the-clock roadside assistance.',
  },
  {
    icon: 'lock',
    title: 'Safe & Secure Buying',
    text: 'Secure payments, verified sellers and full legal support on every single transaction.',
  },
]

export const TEAM = [
  {
    name: 'Jasur Karimov',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Madina Azizova',
    role: 'Head of Sales',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Doston Rahimov',
    role: 'Chief Mechanic',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Nilufar Yusupova',
    role: 'Customer Success',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80&auto=format&fit=crop',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Aziz Tashpulatov',
    role: 'Bought a BMW X5',
    quote:
      'Found my dream car in less than a week. The inspection report was spotless and the whole deal took just two days. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Kamola Ergasheva',
    role: 'Sold her Audi A4',
    quote:
      'I listed my car on a Monday and it was sold by Friday at the price I wanted. The team handled every single document for me.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Sherzod Norboyev',
    role: 'Bought a Toyota RAV4',
    quote:
      'The financing calculator showed me exactly what I could afford. Approval took 20 minutes. The whole experience was effortless.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Dilnoza Saidova',
    role: 'Traded in her sedan',
    quote:
      'Trade-in was surprisingly simple. They gave me a fair price instantly and deducted it from my new car on the spot.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop',
    rating: 4,
  },
  {
    name: 'Bekzod Aliyev',
    role: 'Bought a Porsche 911',
    quote:
      'Premium experience from start to finish. Test drive at my office, transparent history report and a flawless handover.',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&q=80&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Gulnora Mirzayeva',
    role: 'First-time buyer',
    quote:
      'As a first-time buyer I was nervous, but the advisor walked me through every step. I drove home the same day. Thank you!',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80&auto=format&fit=crop',
    rating: 5,
  },
]

export const BLOG_POSTS = [
  {
    title: 'Top 10 Electric Vehicles to Watch in 2026',
    category: 'Electric',
    date: 'Mar 12, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900&q=80&auto=format&fit=crop',
  },
  {
    title: 'How to Negotiate the Best Price on a Used Car',
    category: 'Buying Guide',
    date: 'Feb 28, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80&auto=format&fit=crop',
  },
  {
    title: '5 Signs Your Car Is Ready for a Trade-In',
    category: 'Selling',
    date: 'Feb 15, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=80&auto=format&fit=crop',
  },
]
