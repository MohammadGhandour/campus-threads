import { PRODUCTS } from "../data/products"
import { delay } from "../utils"

export interface ProductFilters {
  category?: string
  sort?: SortOption
  minPrice?: number
  maxPrice?: number
  colors?: string[]
  sizes?: string[]
  customizable?: boolean
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await delay();
  return PRODUCTS.filter(p => p.featured);
}

export async function fetchProducts(filters: ProductFilters): Promise<Product[]> {
  await delay();
  let results = [...PRODUCTS]

  if (filters.category)
    results = results.filter(p => p.category === filters.category)

  if (filters.minPrice !== undefined)
    results = results.filter(p => p.basePrice >= filters.minPrice!)

  if (filters.maxPrice !== undefined)
    results = results.filter(p => p.basePrice <= filters.maxPrice!)

  if (filters.colors?.length)
    results = results.filter(p =>
      p.colors.some(c => filters.colors!.map(c => c.toLowerCase()).includes(c.name.toLowerCase()))
    )

  if (filters.sizes?.length)
    results = results.filter(p =>
      p.sizes.some(s => filters.sizes!.map(s => s.toLowerCase()).includes(s.toLowerCase()))
    )

  if (filters.customizable)
    results = results.filter(p => p.isCustomizable)

  switch (filters.sort) {
    case 'price-asc': results.sort((a, b) => a.basePrice - b.basePrice); break
    case 'price-desc': results.sort((a, b) => b.basePrice - a.basePrice); break
    case 'popular': results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
    // 'newest' = default array order
  }

  return results
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  await delay();
  return PRODUCTS.find(p => p.slug === slug)
}

export async function getRelatedProducts(category: string, excludeSlug: string): Promise<Product[] | undefined> {
  await delay();
  return PRODUCTS.filter(p => p.category === category && p.slug !== excludeSlug)
    .slice(0, 4)
}

export async function getCustomizableProducts(): Promise<Product[]> {
  await delay();
  return PRODUCTS.filter(p => p.isCustomizable)
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await delay();
  return PRODUCTS.find(p => p.id === id)
}