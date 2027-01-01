import { useCategories, getCategoryLabel } from '../../hooks/useCategories'
import { Link } from 'react-router-dom'

const customerLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Lingora', path: '/about' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Search Products', path: '/search' },
  { name: 'Wishlist', path: '/wishlist' },
  { name: 'Shopping Cart', path: '/cart' },
  { name: 'Admin Access', path: '/admin' },
]

export default function Footer() {
  const dynamicCategories = useCategories()
  const collections = [
    { name: 'All Furniture', path: '/collections' },
    ...dynamicCategories.map(category => ({
      name: getCategoryLabel(category),
      path: '/collections/' + encodeURIComponent(category)
    }))
  ]

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="page-container py-8 md:py-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Link to="/" className="font-display text-4xl tracking-widest">
              LINGORA
            </Link>
            <p className="mt-4 text-sm text-gold">
              Timeless Craft. Inspired Living.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-sand">
              Thoughtfully designed furniture for beautiful,
              comfortable and enduring spaces.
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Collections</h2>
            <nav aria-label="Footer collections" className="flex flex-col gap-1 md:gap-3">
              {collections.map((item) => (
                <Link key={item.path} to={item.path}
                  className="text-sm text-sand transition hover:text-white">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Explore</h2>
            <nav aria-label="Footer navigation" className="flex flex-col gap-1 md:gap-3">
              {customerLinks.map((item) => (
                <Link key={item.path} to={item.path}
                  className="text-sm text-sand transition hover:text-white">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Our Philosophy</h2>
            <p className="text-sm leading-relaxed text-sand">
              Natural inspiration, timeless design and thoughtful
              details for contemporary living.
            </p>
            <Link to="/about"
              className="mt-5 inline-block border-b border-gold pb-1 text-sm text-gold">
              Discover our story
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs text-sand">
          <p>© {new Date().getFullYear()} LINGORA. All rights reserved.</p>
          <p>Furniture e-commerce demonstration.</p>
        </div>
      </div>
    </footer>
  )
}
