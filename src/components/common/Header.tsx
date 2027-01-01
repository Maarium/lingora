import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Search, ChevronDown, ArrowRight } from 'lucide-react'
import { useCategories, getCategoryLabel } from '../../hooks/useCategories'
import { useProductStore } from '../../store/productStore'
import { matchesSearch } from '../../utils/catalog'
import { formatPrice, getImageUrl } from '../../utils/formatters'
import ShoppingCounters from './ShoppingCounters'

export default function Header() {
  const categories = useCategories()
  const products = useProductStore(state => state.products)
  const defaultCategories = ['living', 'bedroom', 'dining']
  const additionalCategories = categories.filter(category => !defaultCategories.includes(category))
  const navigation = [
    { label: 'Home', to: '/' },
    ...defaultCategories.filter(category => categories.includes(category)).map(category => ({
      label: getCategoryLabel(category),
      to: '/collections/' + encodeURIComponent(category),
    })),
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ]
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const suggestions = query.trim() ? products.filter(product => matchesSearch(product, query)).slice(0, 5) : []

  function closePanels() {
    setMenuOpen(false)
    setSearchOpen(false)
  }

  function submitSearch() {
    navigate('/collections' + (query.trim() ? '?q=' + encodeURIComponent(query.trim()) : ''))
    closePanels()
  }

  function renderMoreCollections(mobile = false) {
    if (!additionalCategories.length) return null
    return (
      <details className={mobile ? 'border-b border-line' : 'relative'}>
        <summary className={`flex cursor-pointer list-none items-center gap-1.5 uppercase tracking-widest text-walnut [&::-webkit-details-marker]:hidden ${mobile ? 'py-4 text-sm' : 'text-xs font-semibold'}`}>
          More <ChevronDown size={14} />
        </summary>
        <div className={mobile
          ? 'max-h-64 overflow-y-auto pb-3 pl-4'
          : 'absolute left-0 top-full z-50 mt-3 max-h-80 w-60 overflow-y-auto border border-line bg-cream p-2 shadow-elevated'}>
          {additionalCategories.map(category => (
            <NavLink key={category}
              to={'/collections/' + encodeURIComponent(category)}
              onClick={event => {
                event.currentTarget.closest('details')?.removeAttribute('open')
                closePanels()
              }}
              className={({ isActive }) =>
                `block wrap-break-word px-4 py-3 text-sm hover:bg-sand ${isActive ? 'font-semibold text-walnut' : 'text-muted'}`}>
              {getCategoryLabel(category)}
            </NavLink>
          ))}
        </div>
      </details>
    )
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream">
      <div className="bg-walnut px-4 py-2 text-center text-[10px] tracking-[0.18em] text-ivory">
        TIMELESS CRAFT. INSPIRED LIVING.
      </div>
      <div className="page-container flex h-[76px] items-center justify-between gap-2 lg:h-24 lg:px-10">
        <button type="button" className="shrink-0 p-1 xl:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false) }}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <Link to="/" onClick={closePanels}
          className="font-display text-[22px] font-semibold tracking-[0.12em] text-walnut sm:text-3xl lg:text-4xl">
          LINGORA
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          {navigation.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={closePanels}
              className={({ isActive }) => `text-xs font-semibold uppercase tracking-widest transition-colors ${isActive ? 'text-walnut underline underline-offset-8' : 'text-muted hover:text-walnut'}`}>
              {item.label}
            </NavLink>
          ))}
          {renderMoreCollections()}
        </nav>
        <div className="flex shrink-0 items-center gap-1 text-walnut sm:gap-4">
          <button type="button" aria-label={searchOpen ? 'Close search' : 'Search products'}
            aria-expanded={searchOpen} aria-controls="header-search"
            className="inline-flex min-h-11 min-w-8 items-center justify-center"
            onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false) }}>
            {searchOpen ? <X size={22} strokeWidth={1.5} /> : <Search size={22} strokeWidth={1.5} />}
          </button>
          <ShoppingCounters onNavigate={closePanels} />
        </div>
      </div>
      {searchOpen && (
        <section id="header-search" aria-label="Product search" className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-y border-line bg-cream shadow-elevated"
          onKeyDown={event => { if (event.key === 'Escape') setSearchOpen(false) }}>
          <div className="mx-auto max-w-3xl px-4 py-6 md:py-8">
            <form onSubmit={event => { event.preventDefault(); submitSearch() }} className="flex items-center gap-2 border border-walnut bg-white px-3">
              <Search size={19} className="shrink-0 text-walnut" />
              <input type="search" autoFocus aria-label="Search furniture" value={query}
                onChange={event => setQuery(event.target.value)} placeholder="Search furniture…"
                className="min-w-0 flex-1 bg-transparent py-3 outline-none" />
              <button type="submit" className="shrink-0 bg-walnut px-3 py-2 text-xs font-semibold text-white sm:px-5">Search</button>
            </form>
            {query.trim() ? (
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted" aria-live="polite">{suggestions.length ? 'Matching products' : 'No matching products'}</p>
                {suggestions.map(product => (
                  <Link to={`/products/${encodeURIComponent(product.id)}`} key={product.id} onClick={closePanels}
                    className="flex items-center gap-3 border-b border-line py-2 hover:bg-ivory">
                    <img src={getImageUrl(product.image)} alt="" className="h-14 w-14 shrink-0 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-walnut">{product.name}</p>
                      <p className="text-xs text-muted">{formatPrice(product.price)}</p>
                    </div>
                    <ArrowRight size={17} className="shrink-0" />
                  </Link>
                ))}
                <button type="button" onClick={submitSearch} className="mt-4 text-sm font-semibold text-walnut underline">View all search results</button>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                <span className="mr-2 text-muted">Browse collections</span>
                {categories.slice(0, 6).map(category => (
                  <Link key={category} to={'/collections/' + encodeURIComponent(category)} onClick={closePanels}
                    className="border border-line px-3 py-2 hover:bg-sand">{getCategoryLabel(category)}</Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-y border-line bg-cream px-6 py-4 shadow-elevated xl:hidden">
          {[...navigation, { label: 'All Furniture', to: '/collections' }].map(item => (
            <NavLink key={item.to} to={item.to} onClick={closePanels}
              className="block border-b border-line py-4 text-sm uppercase tracking-widest text-walnut">{item.label}</NavLink>
          ))}
          {renderMoreCollections(true)}
        </nav>
      )}
    </header>
  )
}
