import type { FormEvent } from 'react'
import { Mail, MapPin, Navigation, Phone } from 'lucide-react'
import Container from '../components/ui/Container'

const contact = {
  phone: "0300000000",
  email: "lingora@gmail.com\u001b[D\u001b[",
}

const location = {
  name: 'University of Narowal — New Campus',
  address: '3 KM Shakargarh Road, Narowal, Punjab, Pakistan',
  query: 'University of Narowal New Campus, Shakargarh Road, Narowal, Pakistan',
  placeId: 'ChIJXywkwRFVGTkR0moMm9i-LX8',
}

const destination = encodeURIComponent(location.query)
const mapUrl = `https://www.google.com/maps?q=${destination}&z=16&output=embed`
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}&destination_place_id=${location.placeId}`
const phoneHref = `tel:${contact.phone.replace(/[^+\d]/g, '').replace(/^0/, '+92')}`

const fieldClass =
  'mt-2 block w-full border border-line bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-walnut focus-visible:outline-walnut'

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()

  const data = new FormData(event.currentTarget)
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const subject = String(data.get('subject') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  const body = [
    'Name: ' + name,
    'Email: ' + email,
    '',
    message,
  ].join('\n')

  window.location.href = 'mailto:' + contact.email
    + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(body)
}

export default function ContactPage() {
  return (
    <>
      <section
        className="bg-cover bg-center bg-no-repeat py-16 text-center text-white md:py-24"
        style={{
          backgroundImage: `linear-gradient(rgba(25,20,16,0.66), rgba(25,20,16,0.74)), url(${import.meta.env.BASE_URL}images/banners/living-hero.webp)`,
        }}
      >
        <Container>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory">
            Get in touch
          </p>

          <h1 className="text-5xl text-white md:text-7xl">
            Contact Us
          </h1>

          <div className="mt-7 flex flex-col items-center justify-center gap-2 text-sm sm:flex-row sm:gap-8 md:text-base">
            <a
              href={phoneHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 text-white hover:underline"
            >
              <Phone size={18} aria-hidden="true" />
              {contact.phone}
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 text-white hover:underline"
            >
              <Mail size={18} className="shrink-0" aria-hidden="true" />
              <span className="break-all">{contact.email}</span>
            </a>
          </div>
        </Container>
      </section>

      <section aria-labelledby="form-heading" className="border-b border-line bg-cream">
        <Container className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl">

            <h2 id="form-heading" className="mb-7 text-center font-display text-4xl text-walnut md:text-5xl">
              Send us a message
            </h2>

            <form onSubmit={handleContactSubmit} className="grid gap-5 sm:grid-cols-2">

              <label className="text-sm font-semibold text-walnut">
                Full Name
                <input
                  className={fieldClass}
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  maxLength={100}
                />
              </label>

              <label className="text-sm font-semibold text-walnut">
                Email Address
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  required
                  maxLength={254}
                />
              </label>

              <label className="text-sm font-semibold text-walnut sm:col-span-2">
                Subject
                <input
                  className={fieldClass}
                  name="subject"
                  placeholder="How can we help?"
                  required
                  maxLength={120}
                />
              </label>

              <label className="text-sm font-semibold text-walnut sm:col-span-2">
                Message
                <textarea
                  className={fieldClass + ' min-h-32 resize-y'}
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  maxLength={1500}
                />
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-walnut px-8 py-3 text-sm font-semibold text-white transition hover:bg-charcoal sm:w-auto"
                >
                  <Mail size={18} aria-hidden="true" />
                  Open Email Draft
                </button>

                <p className="mt-3 text-xs text-muted">
                  Your email app will open with your message ready to send.
                </p>
              </div>

            </form>
          </div>
        </Container>
      </section>

      <section aria-labelledby="location-heading" className="bg-cream">

        <Container className="flex flex-col items-start gap-4 py-6 sm:flex-row sm:items-center sm:justify-between md:py-8">

          <div className="flex min-w-0 items-start gap-3">

            <MapPin
              size={23}
              className="mt-1 shrink-0 text-walnut"
              aria-hidden="true"
            />

            <div>
              <p className="eyebrow mb-1">Future Store Location</p>

              <h2 id="location-heading" className="font-display text-2xl text-walnut md:text-3xl">
                {location.name}
              </h2>

              <address className="mt-1 text-sm not-italic text-muted">
                {location.address}
              </address>

              <p className="mt-1 text-xs text-muted">
                Not yet open to visitors.
              </p>
            </div>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-walnut px-6 py-3 text-sm font-semibold text-white hover:bg-charcoal"
          >
            <Navigation size={17} aria-hidden="true" />
            Get Directions
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Container>

        <iframe
          src={mapUrl}
          title="University of Narowal New Campus Map"
          className="block h-[380px] w-full border-0 md:h-[520px]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

      </section>
    </>
  )
}
