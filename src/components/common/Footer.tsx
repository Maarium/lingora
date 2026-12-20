import { Link } from 'react-router-dom'

const collections = [
  { label: 'Living Room', to: '/collections/living' },
  { label: 'Bedroom', to: '/collections/bedroom' },
  { label: 'Dining Room', to: '/collections/dining' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="page-container grid gap-12 py-16 md:grid-cols-3">
        <div>
          <Link
            to="/"
            className="font-display text-4xl tracking-[0.15em]"
          >
            LINGORA
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-sand">
            Thoughtfully designed furniture for beautiful spaces
            and meaningful everyday living.
          </p>
        </div>

        <div>
          <h2 className="mb-6 text-2xl">Collections</h2>
          <div className="flex flex-col gap-4 text-sm text-sand">
            {collections.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl">Discover Lingora</h2>
          <div className="flex flex-col gap-4 text-sm text-sand">
            <Link to="/about">Our Story</Link>
            <Link to="/wishlist">Your Wishlist</Link>
            <Link to="/cart">Shopping Bag</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-container flex flex-wrap justify-between gap-4 py-6 text-xs text-sand">
          <p>© {new Date().getFullYear()} LINGORA. All rights reserved.</p>
          <p>Designed for inspired living.</p>
        </div>
      </div>
    </footer>
  )
}
