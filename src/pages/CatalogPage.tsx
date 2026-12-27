import { useCategories, getCategoryLabel } from '../hooks/useCategories'
import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams, useLocation } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import Container from '../components/ui/Container'
import ProductCard from '../components/product/ProductCard'
import { useProductStore } from '../store/productStore'
import { matchesSearch } from '../utils/catalog'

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

  const [params, setParams] = useSearchParams()
  const { pathname } = useLocation()
  const search = params.get('q') ?? ''
  function setSearch(value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const [sort, setSort] = useState('featured')
  const [inStockOnly, setInStockOnly] = useState(false)

  const filteredProducts = products
    .filter((product) => !category || product.category === category)
    .filter(product => matchesSearch(product, search))
    .filter((product) => !inStockOnly || product.inStock)
    .sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return Number(b.featured) - Number(a.featured)
    })

  if (category && !dynamicCategories.includes(category)) return <Navigate to="/collections" replace />

  const title = category ? getCategoryLabel(category) : search.trim() || pathname === '/search' ? 'Search furniture' : 'All Furniture'


  return (
    <>
      <section className="py-5 md:py-7">
        <Container>

          
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted">
            <Link to="/" className="hover:text-walnut">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/collections" className="hover:text-walnut">Collections</Link>
            {category && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{title}</span>
              </>
            )}
          </nav>

          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">

            <h1 className="font-display text-3xl text-walnut md:text-4xl">
              {title}
            </h1>

            <p aria-live="polite" className="text-sm text-muted">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>

          </div>

          <nav
            aria-label="Furniture categories"
            className="mb-4 flex gap-2 overflow-x-auto pb-2"
          >
            {categories.map((item) => (
              <Link
                key={item.slug}
                aria-current={(category ?? '') === item.slug ? 'page' : undefined}
                to={item.slug
                  ? `/collections/${encodeURIComponent(item.slug)}`
                  : '/collections'}
                className={`shrink-0 border px-4 py-2.5 text-xs uppercase tracking-widest transition-colors ${
                  (category ?? '') === item.slug
                    ? 'border-walnut bg-walnut text-ivory'
                    : 'border-line text-walnut hover:border-walnut'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mb-5 grid gap-3 border-y border-line py-3 sm:grid-cols-2 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
            <div className="flex items-center gap-3 border border-line px-4">
              <Search size={18} />
              <input
                type="search"
                autoFocus={pathname === '/search'}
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


          {filteredProducts.length > 0 ? (
            <div className={
      filteredProducts.length === 1
        ? 'mx-auto grid max-w-sm gap-6 md:max-w-md'
        : filteredProducts.length === 2
          ? 'mx-auto grid max-w-4xl grid-cols-2 gap-4 md:gap-8'
          : 'grid grid-cols-2 gap-x-4 gap-y-8 md:gap-8 lg:grid-cols-3 xl:grid-cols-4'
    }>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-line px-4 py-12 text-center">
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
