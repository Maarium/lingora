import { MapPin, Navigation, ArrowUpRight } from 'lucide-react'
import Container from '../components/ui/Container'

const location = {
  name: 'University of Narowal — New Campus',
  address: '3 KM Shakargarh Road, Narowal, Punjab, Pakistan',
  query: 'University of Narowal New Campus, Shakargarh Road, Narowal, Pakistan',
  placeId: 'ChIJXywkwRFVGTkR0moMm9i-LX8',
}

const destination = encodeURIComponent(location.query)
const placeId = encodeURIComponent(location.placeId)
const mapUrl = `https://www.google.com/maps?q=${destination}&z=16&output=embed`
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}&destination_place_id=${placeId}`
const locationUrl = `https://www.google.com/maps/search/?api=1&query=${destination}&query_place_id=${placeId}`

export default function ContactPage() {
  return (
    <>
      <section
        className="relative bg-cover bg-center bg-no-repeat py-24 text-center md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(25,20,16,0.55), rgba(25,20,16,0.65)), url(${import.meta.env.BASE_URL}images/banners/living-hero.webp)`,
        }}
      >
        <Container>
          <p className="eyebrow mb-4 text-ivory">Get in touch</p>
          <h1 className="text-5xl text-white md:text-7xl">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ivory md:text-base">
            Discover where LINGORA plans to welcome you in the future.
          </p>
        </Container>
      </section>

      <Container className="section-spacing">
        <section
          aria-labelledby="location-heading"
          className="grid overflow-hidden border border-line bg-white shadow-soft lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]"
        >
          <div className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-12">
            <span className="mb-6 flex size-12 items-center justify-center rounded-full bg-ivory text-walnut" aria-hidden="true">
              <MapPin size={24} strokeWidth={1.5} />
            </span>

            <p className="eyebrow mb-3">Future Store Location</p>

            <h2 id="location-heading" className="font-display text-4xl text-walnut md:text-5xl">
              {location.name}
            </h2>

            <address className="mt-4 not-italic leading-relaxed text-muted">
              {location.address}
            </address>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-walnut px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <a
                href={locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-walnut underline underline-offset-4"
              >
                Open in Maps
                <ArrowUpRight size={17} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <iframe
            src={mapUrl}
            title="Map of the University of Narowal New Campus"
            className="block h-[340px] w-full border-0 bg-ivory md:h-[460px] lg:h-full lg:min-h-[460px]"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        <p className="mt-5 text-sm leading-relaxed text-muted">
          Planned location: our store is not yet open to visitors.
        </p>
      </Container>
    </>
  )
}
