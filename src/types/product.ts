export type ProductCategory = 'living' | 'bedroom' | 'dining'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number
  description: string
  material: string
  dimensions: string
  image: string
  featured: boolean
  inStock: boolean
  createdAt: string
  updatedAt: string
}
