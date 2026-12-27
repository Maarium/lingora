import type { Product } from '../types/product'
import { getCategoryLabel } from '../hooks/useCategories'

export function matchesSearch(product: Product, query: string): boolean {
  const text = [product.name, product.description, product.material,
    product.category, getCategoryLabel(product.category), product.dimensions]
    .filter(Boolean).join(' ').toLowerCase()
  return query.trim().toLowerCase().split(/\s+/).every(word => text.includes(word))
}

export function savedProducts(products: Product[], wishlist: string[]): Product[] {
  const ids = new Set(wishlist)
  const seen = new Set<string>()
  return products.filter(product => {
    if (!ids.has(product.id) || seen.has(product.id)) return false
    seen.add(product.id)
    return true
  })
}
