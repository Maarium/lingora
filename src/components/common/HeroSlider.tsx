
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getImageUrl } from '../../utils/formatters'
import Container from '../ui/Container'

export default function HeroSlider() {
  return (
    <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-charcoal text-white md:min-h-[670px] lg:min-h-[76vh]">
      <img
        src={getImageUrl('banners/living-hero.webp')}
        alt="Luxury Lingora furniture collection"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/40 to-black/15" />

      <Container className="py-20 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-white">
            The art of fine living
          </p>

          <h1 className="text-5xl text-white sm:text-6xl lg:text-8xl">
            Spaces worth coming home to.
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-8 text-white md:text-base">
            Discover thoughtfully designed furniture that brings
            warmth, character and timeless elegance into your home.
          </p>

          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-4 bg-ivory px-7 py-4 text-xs font-semibold uppercase tracking-widest text-walnut hover:bg-sand"
          >
            Explore Collections <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  )
}
