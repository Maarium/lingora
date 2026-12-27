import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHero from '../components/common/PageHero'
import { heroImages } from '../utils/heroImages'
import ProductCard from '../components/product/ProductCard'
import { useProductStore } from '../store/productStore'
import { useShoppingStore } from '../store/shoppingStore'
import { savedProducts } from '../utils/catalog'

export default function WishlistPage() {
  const products = useProductStore((s) => s.products)
  const wishlist = useShoppingStore((s) => s.wishlist)
  const saved = savedProducts(products, wishlist)

  return (
    <>
      <PageHero title="Wishlist" eyebrow="Your personal collection" image={heroImages.wishlist}
        description="Keep the pieces you love close at hand." />
      <Container className="section-spacing">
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
    </>
  )
}
