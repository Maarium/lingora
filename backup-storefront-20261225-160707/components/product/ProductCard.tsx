import ProductActions from './ProductActions'
import { Link } from 'react-router-dom'
import type { Product } from '../../types/product'
import {
  formatPrice,
  categoryLabels,
  getImageUrl,
} from '../../utils/formatters'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group">
      <div>
<Link
        to={`/products/${product.id}`}
        className="relative block overflow-hidden bg-sand"
      >
        <img
          src={getImageUrl(product.image)}
          alt={product.name}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {!product.inStock && (
          <span className="absolute left-4 top-4 bg-charcoal px-3 py-2 text-xs text-white">
            Out of stock
          </span>
        )}
      </Link>

      <div className="py-5">
        <p className="text-xs uppercase tracking-widest text-muted">
          {categoryLabels[product.category]}
        </p>

        <Link to={`/products/${product.id}`}>
          <h3 className="mt-2 text-3xl text-walnut">
            {product.name}
          </h3>
        </Link>
<ProductActions product={product} />
</div>

        <p className="mt-3 text-sm font-semibold text-walnut">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  )
}
