import { StaticImageData } from "next/image"

declare global {
  type Category = 'hoodies' | 'tees' | 'caps' | 'accessories'

  interface Product {
    id: string
    name: string
    slug: string
    description: string
    category: Category
    basePrice: number
    images: StaticImageData[]
    colors: ProductColor[]
    sizes: string[]
    isCustomizable: boolean
    materials: string
    careInstructions: string
    featured?: boolean
  }

  type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'popular'
}

export { }