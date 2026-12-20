import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'

const imageBase = `${import.meta.env.BASE_URL}images/`

const collections = [
  {
    name: 'Living Room',
    slug: 'living',
    number: '01',
    image: 'collections/living.webp',
  },
  {
    name: 'Bedroom',
    slug: 'bedroom',
    number: '02',
    image: 'collections/bedroom.webp',
  },
  {
    name: 'Dining Room',
    slug: 'dining',
    number: '03',
    image: 'collections/dining.webp',
  },
]

const featuredProducts = [
  {
    id: 'terra-coffee-table',
    name: 'Terra Coffee Table',
    category: 'Living Room',
    price: 65000,
    image: 'products/coffee-table.webp',
  },
  {
    id: 'aurora-sofa',
    name: 'Aurora Sofa',
    category: 'Living Room',
    price: 185000,
    image: 'products/sofa.webp',
  },
  {
    id: 'luna-armchair',
    name: 'Luna Armchair',
    category: 'Living Room',
    price: 85000,
    image: 'products/armchair.webp',
  },
]

const formatPrice = (price: number) =>
  `PKR ${price.toLocaleString('en-PK')}`

export default function HomePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-walnut text-ivory">
        <img
          src={`${imageBase}banners/hero.webp`}
          alt="Elegant living room with cream furniture and walnut accents"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/60 to-black/40 md:via-black/45 md:to-black/10" />

        <Container className="py-24">
          <div className="max-w-3xl animate-fade-in">
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-sand">
              The art of fine living
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl">
              Spaces worth coming home to.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-ivory md:text-base">
              Discover thoughtfully designed furniture that brings
              warmth, character and timeless elegance into your home.
            </p>

            <Link
              to="/collections"
              className="mt-10 inline-flex items-center gap-4 bg-ivory px-8 py-4 text-xs font-semibold uppercase tracking-widest text-walnut transition-colors hover:bg-sand"
            >
              Explore Collections
              <ArrowRight size={18} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Room Collections */}
      <section className="section-spacing">
        <Container>
          <SectionHeading
            eyebrow="Curated for your home"
            title="Explore our collections"
            description="Distinctive furniture for every space and every moment."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                to={`/collections/${collection.slug}`}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden bg-walnut p-8 text-white"
              >
                <img
                  src={`${imageBase}${collection.image}`}
                  alt={`${collection.name} furniture collection`}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/15 to-black/20" />

                <span className="absolute left-8 top-8 text-xs tracking-widest">
                  {collection.number}
                </span>

                <h3 className="text-4xl lg:text-5xl">
                  {collection.name}
                </h3>

                <span className="mt-4 flex items-center gap-3 text-xs uppercase tracking-widest">
                  Explore collection
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-2"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="section-spacing border-t border-line bg-ivory">
        <Container>
          <SectionHeading
            eyebrow="The Lingora selection"
            title="Designed to be loved"
            description="Discover signature pieces that bring comfort and character to your home."
          />

          <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article key={product.id} className="group">
                <Link
                  to={`/products/${product.id}`}
                  className="block overflow-hidden bg-sand"
                >
                  <img
                    src={`${imageBase}${product.image}`}
                    alt={product.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="py-6">
                  <p className="text-xs uppercase tracking-widest text-muted">
                    {product.category}
                  </p>

                  <Link to={`/products/${product.id}`}>
                    <h3 className="mt-2 text-3xl text-walnut">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-3 text-sm font-semibold text-walnut">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 border border-walnut px-8 py-4 text-xs font-semibold uppercase tracking-widest text-walnut transition-colors hover:bg-walnut hover:text-ivory"
            >
              View All Furniture
              <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Brand Philosophy */}
      <section className="bg-walnut text-ivory">
        <div className="grid lg:grid-cols-2">
          <img
            src={`${imageBase}brand/craftsmanship.webp`}
            alt="Illustration of an artisan finishing walnut furniture"
            loading="lazy"
            className="h-full min-h-[350px] w-full object-cover"
          />

          <div className="flex flex-col items-start justify-center px-8 py-16 md:px-16 lg:py-24">
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-sand">
              The Lingora philosophy
            </p>

            <h2 className="text-5xl md:text-7xl">
              Crafted with intention.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-sand md:text-base">
              Inspired by the beauty of natural materials and
              thoughtful craftsmanship, our design philosophy
              celebrates comfort, individuality and timeless living.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 border-b border-sand pb-2 text-xs font-semibold uppercase tracking-widest"
            >
              Discover our story
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
