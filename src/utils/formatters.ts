import type { ProductCategory } from '../types/product'

export const formatPrice = (price: number): string =>
  `PKR ${price.toLocaleString('en-PK')}`

export const categoryLabels: Record<ProductCategory, string> = {
  living: 'Living Room',
  bedroom: 'Bedroom',
  dining: 'Dining Room',
}

export const getImageUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}images/${path}`
