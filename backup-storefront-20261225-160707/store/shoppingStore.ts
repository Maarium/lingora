import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  productId: string
  quantity: number
}

interface ShoppingState {
  cart: CartItem[]
  wishlist: string[]
  addToCart: (id: string) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  toggleWishlist: (id: string) => void
  clearCart: () => void
}

export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      addToCart: (id) =>
        set((state) => ({
          cart: state.cart.some((item) => item.productId === id)
            ? state.cart.map((item) =>
                item.productId === id
                  ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
                  : item
              )
            : [...state.cart, { productId: id, quantity: 1 }],
        })),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.productId !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: quantity <= 0
            ? state.cart.filter((item) => item.productId !== id)
            : state.cart.map((item) =>
                item.productId === id
                  ? { ...item, quantity: Math.min(99, Math.max(1, quantity)) }
                  : item
              ),
        })),
      toggleWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.includes(id)
            ? state.wishlist.filter((item) => item !== id)
            : [...state.wishlist, id],
        })),
      clearCart: () => set({ cart: [] }),
    }),
    { name: 'lingora-shopping', version: 1 }
  )
)
