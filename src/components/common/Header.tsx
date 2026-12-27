import { useCategories, getCategoryLabel } from '../../hooks/useCategories'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Heart, ShoppingBag, Search, ChevronDown } from 'lucide-react'

export default function Header() {
  const dynamicCategories = useCategories()
  const defaultCategories = ['living', 'bedroom', 'dining']

  const additionalCategories = dynamicCategories.filter(
    category => !defaultCategories.includes(category)
  )
  const navigation = [
    { label: 'Home', to: '/' },
    ...defaultCategories.map(category => ({
      label: getCategoryLabel(category),
      to: '/collections/' + encodeURIComponent(category)
    })),
    { label: 'About', to: '/about' }
  ]

  const [menuOpen, setMenuOpen] = useState(false)

  function renderMoreCollections(mobile = false) {
    if (additionalCategories.length === 0) return null

    return (
      <details className={mobile ? 'border-b border-line' : 'relative'}>
        <summary
          className={`flex cursor-pointer list-none items-center gap-2 uppercase tracking-widest text-walnut [&::-webkit-details-marker]:hidden ${
            mobile ? 'py-4 text-sm' : 'text-xs font-semibold'
          }`}
        >
          More Collections
          <ChevronDown size={14} />
        </summary>

        <div
          className={mobile
            ? 'max-h-72 overflow-y-auto pb-3 pl-4'
            : 'absolute left-0 top-full z-50 mt-3 max-h-80 min-w-56 overflow-y-auto border border-line bg-cream p-2 shadow-lg'}
        >
          {additionalCategories.map(category => (
            <NavLink
              key={category}
              to={'/collections/' + encodeURIComponent(category)}
              onClick={(event) => {
                event.currentTarget.closest('details')?.removeAttribute('open')
                setMenuOpen(false)
              }}
              className={({ isActive }) =>
                `block px-4 py-3 text-sm transition-colors hover:bg-sand ${
                  isActive ? 'font-semibold text-walnut' : 'text-muted'
                }`
              }
            >
              {getCategoryLabel(category)}
            </NavLink>
          ))}
        </div>
      </details>
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-cream">
      <div className="bg-walnut px-4 py-2 text-center text-[10px] tracking-[0.18em] text-ivory">
        TIMELESS CRAFT. INSPIRED LIVING.
      </div>

      <div className="page-container flex h-24 items-center justify-between">
        <button
          className="p-2 lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <Link
          to="/"
          className="font-display text-3xl font-semibold tracking-[0.15em] text-walnut md:text-4xl"
          onClick={() => setMenuOpen(false)}
        >
          LINGORA
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs font-semibold uppercase tracking-widest transition-colors ${
                  isActive ? 'text-walnut underline underline-offset-8' : 'text-muted hover:text-walnut'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {renderMoreCollections()}
        </nav>

        <div className="flex items-center gap-4 text-walnut">
          <Link to="/search" aria-label="Search" className="hidden sm:block">
            <Search size={21} strokeWidth={1.5} />
          </Link>

          <Link to="/wishlist" aria-label="Wishlist" className="hidden sm:block">
            <Heart size={21} strokeWidth={1.5} />
          </Link>

          <Link to="/cart" aria-label="Shopping bag">
            <ShoppingBag size={21} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line bg-cream px-6 py-6 lg:hidden"
        >
          {[...navigation,
            { label: 'Search', to: '/search' },
            { label: 'Wishlist', to: '/wishlist' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-line py-4 text-sm uppercase tracking-widest text-walnut"
            >
              {item.label}
            </NavLink>
          ))}
          {renderMoreCollections(true)}
        </nav>
      )}

      <div className="border-b border-line" />
    </header>
  )
}
