import { Link } from 'react-router-dom'
import { Leaf, Gem, Heart } from 'lucide-react'
import Container from '../components/ui/Container'

export default function AboutPage() {
  return (
    <Container className="section-spacing">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="eyebrow">The Lingora philosophy</p>
        <h1 className="my-6 font-display text-5xl md:text-7xl">
          Timeless Craft. Inspired Living.
        </h1>
        <p className="leading-relaxed text-muted">
          Lingora is a furniture concept inspired by the warmth of natural
          materials, thoughtful craftsmanship and contemporary living.
          We believe every space deserves furniture that feels personal,
          purposeful and enduring.
        </p>
      </div>

      <section className="grid items-center gap-10 lg:grid-cols-2">
        <img
          src={`${import.meta.env.BASE_URL}images/brand/craftsmanship.webp`}
          alt="Artisan working with natural wood"
          className="aspect-square w-full object-cover"
        />
        <div className="lg:p-10">
          <p className="eyebrow">Designed with intention</p>
          <h2 className="my-5 font-display text-4xl md:text-5xl">
            Beautiful spaces begin with thoughtful details.
          </h2>
          <p className="mb-5 leading-relaxed text-muted">
            Our collections bring together refined silhouettes, warm textures
            and understated elegance. From inviting living rooms to restful
            bedrooms and memorable dining spaces, each collection expresses
            a considered approach to interior living.
          </p>
          <Link to="/collections" className="inline-block bg-walnut px-7 py-4 text-sm text-white">
            Discover our collections
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-6 md:grid-cols-3">
        {[
          { icon: Leaf, title: 'Natural Inspiration', description: 'Warm tones, organic textures and a connection to nature.' },
          { icon: Gem, title: 'Timeless Design', description: 'Considered proportions and refined, enduring aesthetics.' },
          { icon: Heart, title: 'Inspired Living', description: 'Spaces designed around comfort, character and everyday moments.' },
        ].map(({ icon: Icon, title, description }) => (
          <article key={title} className="border border-line bg-cream p-8 text-center">
            <Icon size={30} className="mx-auto mb-5 text-gold" />
            <h3 className="mb-3 font-display text-3xl">{title}</h3>
            <p className="text-sm leading-relaxed text-muted">{description}</p>
          </article>
        ))}
      </section>
    </Container>
  )
}
