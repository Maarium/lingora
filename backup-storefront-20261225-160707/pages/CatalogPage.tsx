import { useCategories, getCategoryLabel } from '../hooks/useCategories'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import Container from '../components/ui/Container'
import ProductCard from '../components/product/ProductCard'
import { useProductStore } from '../store/productStore'
import { categoryLabels } from '../utils/formatters'

export default function CatalogPage() {
  const dynamicCategories = useCategories()
  const categories = [
    { label: 'All Furniture', slug: '' },
    ...dynamicCategories.map(category => ({
      label: getCategoryLabel(category),
      slug: category
    }))
  ]

  const { category } = useParams()
  const products = useProductStore((state) => state.products)

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [inStockOnly, setInStockOnly] = useState(false)

  const filteredProducts = products
    .filter((product) => !category || product.category === category)
    .filter((product) => {
      const query = search.trim().toLowerCase()

      return [
        product.name,
        product.description,
        product.material,
        categoryLabels[product.category],
      ].some((value) => value.toLowerCase().includes(query))
    })
    .filter((product) => !inStockOnly || product.inStock)
    .sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return Number(b.featured) - Number(a.featured)
    })

  const title = category
    ? getCategoryLabel(category)
    : 'All Furniture'

  return (
    <>
      <section className="bg-ivory py-20 text-center">
        <Container>
          <p className="eyebrow mb-5">The Lingora Collection</p>
          <h1 className="text-5xl md:text-7xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
            Discover thoughtfully designed furniture for
            beautiful spaces and inspired everyday living.
          </p>
        </Container>
      </section>

      <section className="section-spacing">
        <Container>
          <nav
            aria-label="Furniture categories"
            className="mb-10 flex flex-wrap gap-3"
          >
            {categories.map((item) => (
              <Link
                key={item.slug}
                to={item.slug
                  ? `/collections/${item.slug}`
                  : '/collections'}
                className={`border px-5 py-3 text-xs uppercase tracking-widest transition-colors ${
                  (category ?? '') === item.slug
                    ? 'border-walnut bg-walnut text-ivory'
                    : 'border-line text-walnut hover:border-walnut'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mb-8 grid gap-4 border-y border-line py-6 md:grid-cols-3">
            <div className="flex items-center gap-3 border border-line px-4">
              <Search size={18} />
              <input
                type="search"
                aria-label="Search furniture"
                placeholder="Search furniture..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-3 border border-line px-4">
              <SlidersHorizontal size={18} />
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="w-full bg-transparent py-3 text-sm"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => setInStockOnly(event.target.checked)}
                className="accent-walnut"
              />
              In-stock products only
            </label>
          </div>

          <p aria-live="polite" className="mb-8 text-sm text-muted">
            {filteredProducts.length} products found
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-ivory px-6 py-20 text-center">
              <h2 className="text-4xl">No products found</h2>

              <p className="mt-4 text-sm text-muted">
                Explore another collection or adjust your filters.
              </p>

              <button
                onClick={() => {
                  setSearch('')
                  setSort('featured')
                  setInStockOnly(false)
                }}
                className="mt-6 border border-walnut px-6 py-3 text-sm"
              >
                Reset filters
              </button>

              <Link
                to="/collections"
                className="mt-5 block text-sm underline"
              >
                View all furniture
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
