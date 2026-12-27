import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { useShoppingStore } from '../../store/shoppingStore'

export default function ShoppingCounters() {
  const count = useShoppingStore((s) =>
    s.cart.reduce((total, item) => total + item.quantity, 0)
  )
  const saved = useShoppingStore((s) => s.wishlist.length)

  return (
    <div className="fixed right-4 bottom-4 z-40 flex gap-3 rounded-full border border-line bg-cream p-3 shadow-elevated">
      <Link to="/wishlist" aria-label={`Wishlist: ${saved} items`} className="flex items-center gap-1 px-2 text-walnut">
        <Heart size={19} /><span className="text-xs">{saved}</span>
      </Link>
      <Link to="/cart" aria-label={`Cart: ${count} items`} className="flex items-center gap-1 px-2 text-walnut">
        <ShoppingBag size={19} /><span className="text-xs">{count}</span>
      </Link>
    </div>
  )
}
