import { getImageUrl } from '../utils/formatters'
import { useCategories, getCategoryLabel } from '../hooks/useCategories'
import ProductCard from '../components/product/ProductCard'
import { useProductStore } from '../store/productStore'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSlider from '../components/common/HeroSlider'
import { collectionHero } from '../utils/heroImages'

const imageBase = `${import.meta.env.BASE_URL}images/`

export default function HomePage() {
  const dynamicCategories = useCategories()
  const products = useProductStore((state) => state.products)

  const collections = dynamicCategories.map(category => {
    const categoryProduct = products.find(
      product => product.category === category && product.image
    )

    const isDefault = ['living', 'bedroom', 'dining'].includes(category)

    return {
      name: getCategoryLabel(category),
      slug: category,
      lifestyle: isDefault,
      image: isDefault
        ? getImageUrl(collectionHero(category))
        : categoryProduct
          ? getImageUrl(categoryProduct.image)
          : '',
    }
  })

  const featuredProducts = products.filter((product) => product.featured)

  return (
    <>
      <HeroSlider />

      {/* Room Collections */}
      <section className="section-spacing">
        <Container>
          <SectionHeading
            eyebrow="Curated for your home"
            title="Explore our collections"
            description="Distinctive furniture for every space and every moment."
          />

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-7">
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                to={`/collections/${encodeURIComponent(collection.slug)}`}
                className="group flex min-w-0 flex-col overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-ivory">
                  {collection.image ? (
                    <img src={collection.image} alt={collection.name} loading="lazy"
                      className="h-full w-full object-cover object-center" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted">Image unavailable</div>
                  )}
                </div>
                
<div className="flex items-start justify-between gap-3 py-4">
  <h3 className="min-w-0 break-words font-display text-2xl leading-tight text-walnut md:text-3xl">
    {collection.name}
  </h3>

  <ArrowRight
    size={20}
    aria-hidden="true"
    className="mt-1 shrink-0 text-walnut transition-transform group-hover:translate-x-1"
  />
</div>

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

          <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-4 md:gap-8 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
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
            src={`${imageBase}banners/craft-hero.webp`}
            alt="Furniture craftsmanship studio"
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
