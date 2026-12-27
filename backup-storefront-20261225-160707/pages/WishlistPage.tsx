import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Container from '../components/ui/Container'
import ProductCard from '../components/product/ProductCard'
import { useProductStore } from '../store/productStore'
import { useShoppingStore } from '../store/shoppingStore'

export default function WishlistPage() {
  const products = useProductStore((s) => s.products)
  const wishlist = useShoppingStore((s) => s.wishlist)
  const saved = products.filter((product) => wishlist.includes(product.id))

  return (
    <Container className="section-spacing">
      <p className="eyebrow">Your personal collection</p>
      <h1 className="mb-10 font-display text-5xl">Wishlist</h1>
      {saved.length === 0 ? (
        <div className="py-20 text-center">
          <Heart size={48} className="mx-auto mb-5 text-gold" />
          <h2 className="font-display text-3xl">Save what inspires you</h2>
          <p className="my-5 text-muted">Keep your favourite pieces in one place.</p>
          <Link to="/collections" className="inline-block bg-walnut px-8 py-3 text-white">Discover furniture</Link>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </Container>
  )
}
