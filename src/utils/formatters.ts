import type { ProductCategory } from '../types/product'

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString('en-PK')}`
}

export const categoryLabels: Record<ProductCategory, string> = {
  living: 'Living Room',
  bedroom: 'Bedroom',
  dining: 'Dining Room',
}

export function getImageUrl(path: string): string {
  if (!path) return `${import.meta.env.BASE_URL}images/products/sofa.webp`

  if (/^(data:image\/|blob:|https?:\/\/)/i.test(path)) {
    return path
  }

  const cleanPath = path
    .replace(/^\/+/, '')
    .replace(/^public\//, '')
    .replace(/^images\//, '')

  return `${import.meta.env.BASE_URL}images/${cleanPath}`
}

export { getCategoryLabel } from '../hooks/useCategories'
