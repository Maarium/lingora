import { Heart, ShoppingBag, Check } from 'lucide-react'
import { useShoppingStore } from '../../store/shoppingStore'
import type { Product } from '../../types/product'

export default function ProductActions({ product }: { product: Product }) {
  const addToCart = useShoppingStore((s) => s.addToCart)
  const toggleWishlist = useShoppingStore((s) => s.toggleWishlist)
  const saved = useShoppingStore((s) => s.wishlist.includes(product.id))
  const quantity = useShoppingStore(
    (s) => s.cart.find((item) => item.productId === product.id)?.quantity ?? 0
  )

  return (
    <div className="flex items-center gap-2 py-3">
      <button
        type="button"
        disabled={!product.inStock}
        onClick={() => addToCart(product.id)}
        className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-walnut px-4 py-3 text-sm font-semibold text-white transition hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-40"
      >
        {quantity > 0 ? <Check size={17} /> : <ShoppingBag size={17} />}
        {!product.inStock
          ? 'Out of stock'
          : quantity > 0
            ? `Add another (${quantity})`
            : 'Add to cart'}
      </button>
      <button
        type="button"
        aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={saved}
        onClick={() => toggleWishlist(product.id)}
        className="rounded-sm border border-line p-3 text-walnut transition hover:bg-sand"
      >
        <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
      </button>
    </div>
  )
}
