export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    image: '/placeholder.png',
    description:
      'Experience studio-quality sound anywhere with our flagship wireless headphones. Featuring advanced active noise cancellation, 40-hour battery life, and premium memory foam ear cushions. Perfect for commuters, remote workers, and audiophiles who refuse to compromise on sound quality.',
    shortDescription:
      'Studio-quality sound with 40-hour battery and active noise cancellation.',
    price: 299,
    category: 'Audio',
  },
  {
    id: 2,
    name: 'Ergonomic Standing Desk',
    image: '/placeholder.png',
    description:
      'Transform your workspace with our height-adjustable standing desk. Engineered for all-day comfort, it transitions from sitting to standing in seconds with whisper-quiet motors. The spacious 60" x 30" surface supports up to 275 lbs, while the programmable memory presets ensure you always find your perfect height.',
    shortDescription:
      'Height-adjustable desk with quiet motors and programmable memory presets.',
    price: 799,
    category: 'Office',
  },
  {
    id: 3,
    name: 'Smart Home Hub',
    image: '/placeholder.png',
    description:
      "Unify your smart home devices with our intelligent hub. Compatible with over 200 devices across all major platforms — Zigbee, Z-Wave, Matter, and Wi-Fi. Features a built-in voice assistant, local processing for privacy, and an intuitive app that gives you complete control whether you're home or away.",
    shortDescription:
      'Universal smart home controller compatible with 200+ devices across all platforms.',
    price: 149,
    category: 'Smart Home',
  },
]

export default products
