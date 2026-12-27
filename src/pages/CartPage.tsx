import { Link } from 'react-router-dom'
import { ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react'
import Container from '../components/ui/Container'
import { useProductStore } from '../store/productStore'
import { useShoppingStore } from '../store/shoppingStore'
import { formatPrice, getImageUrl } from '../utils/formatters'

export default function CartPage() {
  const products = useProductStore((s) => s.products)
  const { cart: storedCart, removeFromCart, updateQuantity, clearCart } = useShoppingStore()
  const activeIds = new Set(products.map(product => product.id))
  const cart = storedCart.filter(item => activeIds.has(item.productId))
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId)
    return total + (product?.inStock ? product.price * item.quantity : 0)
  }, 0)
  const unavailable = cart.some((item) =>
    !products.find((p) => p.id === item.productId)?.inStock
  )

  return (
    <>
      <Container className="pt-6 md:pt-8">
              <h1 className="font-display text-3xl text-walnut md:text-5xl">
                Shopping Bag
              </h1>
            </Container>
      <Container className="pb-12 pt-6 md:pb-20 md:pt-8">
      {cart.length === 0 ? (
        <div className="py-20 text-center">
          <ShoppingBag size={48} className="mx-auto mb-5 text-gold" />
          <h2 className="font-display text-3xl">Your cart is empty</h2>
          <p className="my-5 text-muted">Discover furniture worth coming home to.</p>
          <Link to="/collections" className="inline-block bg-walnut px-8 py-3 text-white">
            Explore collections
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId)
              return (
                <article key={item.productId} className="grid grid-cols-[80px_minmax(0,1fr)] items-start gap-3 border-b border-line py-5 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                  {product && (
                    <Link to={`/products/${product.id}`}>
                      <img src={getImageUrl(product.image)} alt={product.name} className="h-28 w-20 rounded-sm object-contain sm:w-24" />
                    </Link>
                  )}
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-2xl">{product?.name ?? 'Removed product'}</h2>
                    <p className="text-sm text-muted">
                      {product?.inStock ? formatPrice(product.price) : 'Unavailable'}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="flex h-11 w-11 items-center justify-center border border-line"><Minus size={15} /></button>
                      <span>{item.quantity}</span>
                      <button aria-label="Increase quantity" disabled={!product?.inStock || item.quantity >= 99} onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="flex h-11 w-11 items-center justify-center border border-line disabled:opacity-40"><Plus size={15} /></button>
                    </div>
                  </div>
                  <span className="break-words text-sm font-semibold sm:text-base">{product?.inStock ? formatPrice(product.price * item.quantity) : '—'}</span>
                  <button aria-label="Remove product" onClick={() => removeFromCart(item.productId)} className="p-2 text-muted hover:text-error"><Trash2 size={19} /></button>
                </article>
              )
            })}
            <button onClick={clearCart} className="text-sm text-muted underline">Clear cart</button>
          </div>
          <aside className="h-fit min-w-0 border border-line bg-cream p-4 sm:p-7">
            <h2 className="mb-6 font-display text-3xl">Order Summary</h2>
            <div className="flex flex-wrap justify-between gap-3 border-b border-line pb-4">
              <span>Subtotal</span><strong>{formatPrice(subtotal)}</strong>
            </div>
            <p className="my-5 text-sm text-muted">Delivery charges are not included.</p>
            {unavailable && <p className="mb-4 text-sm text-error">Remove unavailable products before proceeding.</p>}
            <button
              disabled={unavailable}
              onClick={() => window.alert('This is a frontend demonstration. No payment or order has been processed.')}
              className="w-full bg-walnut px-5 py-4 text-white disabled:opacity-40"
            >
              Proceed to checkout
            </button>
            <Link to="/collections" className="mt-5 block text-center text-sm underline">Continue shopping</Link>
          </aside>
        </div>
      )}
      </Container>
    </>
  )
}
