import ProductActions from '../components/product/ProductActions'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Container from '../components/ui/Container'
import { useProductStore } from '../store/productStore'
import {
  formatPrice,
  getCategoryLabel,
  getImageUrl,
} from '../utils/formatters'

export default function ProductDetailsPage() {
  const { id } = useParams()

  const product = useProductStore((state) =>
    state.products.find((item) => item.id === id)
  )

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-5xl">Product not found</h1>
        <Link
          to="/collections"
          className="mt-8 inline-block underline"
        >
          Browse furniture
        </Link>
      </Container>
    )
  }

  return (
    <section className="section-spacing">
      <Container>
        <Link
          to={`/collections/${encodeURIComponent(product.category)}`}
          className="mb-8 inline-flex items-center gap-3 text-sm text-muted"
        >
          <ArrowLeft size={16} />
          Back to collection
        </Link>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex items-center justify-center overflow-hidden bg-ivory">
            <img
              src={getImageUrl(product.image)}
              alt={product.name}
              className="aspect-[4/5] max-h-[720px] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="eyebrow mb-4">
              {getCategoryLabel(product.category)}
            </p>

            <h1 className="text-5xl md:text-7xl">
              {product.name}
            </h1>

            <p className="mt-6 text-2xl font-semibold text-walnut">
              {formatPrice(product.price)}
            </p>

            <p className="mt-6 text-sm leading-8 text-muted">
              {product.description}
            </p>

            <div className="mt-8 border-y border-line py-6">
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="font-semibold text-walnut">Material</dt>
                  <dd className="mt-2 text-muted">{product.material}</dd>
                </div>

                <div>
                  <dt className="font-semibold text-walnut">Dimensions</dt>
                  <dd className="mt-2 text-muted">{product.dimensions}</dd>
                </div>

                <div>
                  <dt className="font-semibold text-walnut">Availability</dt>
                  <dd className={`mt-2 ${
                    product.inStock ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {product.inStock ? 'In stock' : 'Out of stock'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 max-w-lg"><ProductActions product={product} /></div>
            <p className="mt-6 text-xs leading-6 text-muted">
              Product specifications and imagery are currently
              provided for demonstration purposes.
            </p>
          </div>
        </div>

</Container>
    </section>
  )
}
