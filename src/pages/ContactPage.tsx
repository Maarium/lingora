import type { FormEvent } from 'react'
import { Mail, Phone } from 'lucide-react'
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
const phoneHref = `tel:${contact.phone.replace(/[^+\d]/g, '').replace(/^0/, '+92')}`

const fieldClass =
  'mt-2 block w-full border border-line bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-walnut focus-visible:outline-walnut'

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()

  const data = new FormData(event.currentTarget)
  const email = String(data.get('email') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  window.location.href = 'mailto:' + contact.email
    + '?subject=' + encodeURIComponent('New Lingora enquiry')
    + '&body=' + encodeURIComponent('Email: ' + email + '\n\n' + message)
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

      <section aria-labelledby="form-heading" className="bg-cream">
        <Container className="py-8 md:py-10">

          <form
            onSubmit={handleContactSubmit}
            className="mx-auto grid max-w-2xl gap-4"
          >
            <h2 id="form-heading" className="text-center font-display text-3xl text-walnut md:text-4xl">
              Send us a message
            </h2>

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

            <label className="text-sm font-semibold text-walnut">
              Message
              <textarea
                className={fieldClass + ' resize-y'}
                name="message"
                rows={4}
                placeholder="Write your message..."
                required
                maxLength={1500}
              />
            </label>

            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-walnut px-7 py-3 text-sm font-semibold text-white hover:bg-charcoal"
            >
              <Mail size={18} aria-hidden="true" />
              Open Email Draft
            </button>

            <p className="text-center text-xs text-muted">
              Opens your email app to send the message.
            </p>
          </form>

        </Container>
      </section>

      <section aria-label="Future store location">
        <iframe
          src={mapUrl}
          title="Future Lingora store location — University of Narowal New Campus"
          className="block h-[380px] w-full border-0 md:h-[520px]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  )
}
