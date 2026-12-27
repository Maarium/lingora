import { useMemo } from 'react'
import { useProductStore } from '../store/productStore'
import type { Product } from '../types/product'

const preferred = ['living', 'bedroom', 'dining']

export function categoriesFromProducts(products: Product[]): string[] {
  const active = [...new Set(products.map(product => product.category).filter(Boolean))]
  return [
    ...preferred.filter(category => active.includes(category)),
    ...active.filter(category => !preferred.includes(category))
      .sort((a, b) => a.localeCompare(b)),
  ]
}

export function useCategories() {
  const products = useProductStore(state => state.products)
  return useMemo(() => categoriesFromProducts(products), [products])
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    living: 'Living Room',
    bedroom: 'Bedroom',
    dining: 'Dining Room',
  }

  return Object.prototype.hasOwnProperty.call(labels, category) ? labels[category] : category
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())
}
