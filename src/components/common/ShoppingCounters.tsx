import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { useShoppingStore } from '../../store/shoppingStore'
import { useProductStore } from '../../store/productStore'
import { savedProducts } from '../../utils/catalog'

export default function ShoppingCounters({ onNavigate }: { onNavigate?: () => void }) {
  const products = useProductStore(s => s.products)
  const wishlist = useShoppingStore(s => s.wishlist)
  const cart = useShoppingStore(s => s.cart)
  const saved = savedProducts(products, wishlist).length
  const activeIds = new Set(products.map(product => product.id))
  const count = cart
    .filter(item => activeIds.has(item.productId))
    .reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <Link onClick={onNavigate} to="/wishlist" aria-label={`Wishlist: ${saved} items`} className="relative inline-flex min-h-11 min-w-9 sm:min-w-11 items-center justify-center text-walnut">
        <Heart size={22} strokeWidth={1.5} />
        <span className="absolute right-0 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-walnut px-1 text-[10px] leading-none text-white">{saved}</span>
      </Link>
      <Link onClick={onNavigate} to="/cart" aria-label={`Cart: ${count} items`} className="relative inline-flex min-h-11 min-w-9 sm:min-w-11 items-center justify-center text-walnut">
        <ShoppingBag size={22} strokeWidth={1.5} />
        <span className="absolute right-0 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-walnut px-1 text-[10px] leading-none text-white">{count}</span>
      </Link>
    </div>
  )
}
