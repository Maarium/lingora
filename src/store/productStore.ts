import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../types/product'
import { initialProducts } from '../data/products'

interface ProductState {
  products: Product[]
  addProduct: (product: Product) => void
  updateProduct: (
    id: string,
    changes: Partial<Omit<Product, 'id' | 'createdAt'>>
  ) => void
  deleteProduct: (id: string) => void
  resetProducts: () => void
}

export const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      products: [...initialProducts],

      addProduct: (product) =>
        set((state) => ({
          products: [...state.products, product],
        })),

      updateProduct: (id, changes) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id
              ? {
                  ...product,
                  ...changes,
                  updatedAt: new Date().toISOString(),
                }
              : product
          ),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter(
            (product) => product.id !== id
          ),
        })),

      resetProducts: () =>
        set({ products: [...initialProducts] }),
    }),
    {
      name: 'lingora-products',
      version: 3,

      migrate: (persistedState) => {
        const state = persistedState as Partial<ProductState> | undefined

        return {
          products: Array.isArray(state?.products)
            ? state.products
            : [...initialProducts],
        }
      },

      partialize: (state) => ({
        products: state.products,
      }),
    }
  )
)
