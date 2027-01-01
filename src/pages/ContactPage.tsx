import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, Phone } from 'lucide-react'
import './ContactPage.css'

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

export default function ContactPage() {
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null)

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!message) {
      setFeedback({ text: 'Please enter a message.', error: true })
      return
    }

    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem('lingora-contact-messages') ?? '[]'
      )

      const messages = Array.isArray(saved) ? saved : []

      localStorage.setItem(
        'lingora-contact-messages',
        JSON.stringify([
          ...messages.slice(-19),
          { email, message, createdAt: new Date().toISOString() },
        ])
      )

      form.reset()

      setFeedback({
        text: 'Message saved in this browser. No email was sent.',
        error: false
      })

    } catch {
      setFeedback({
        text: 'Unable to save your message. Please try again.',
        error: true
      })
    }
  }

  return (
    <div className="contact-page">

        <section
          className="contact-editorial"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(30,22,16,.88) 0%, rgba(30,22,16,.57) 48%, rgba(30,22,16,.12) 100%), linear-gradient(0deg, rgba(30,22,16,.5), transparent 60%), url(${import.meta.env.BASE_URL}images/banners/living-hero.webp)`,
          }}
        >
          <div className="contact-editorial-content">

            <p className="contact-kicker">Get in touch</p>

            <h1>Contact Us</h1>

            <div className="contact-channels" aria-label="Contact details">

              <a href={phoneHref}>
                <Phone size={19} strokeWidth={1.5} aria-hidden="true" />
                <span>{contact.phone}</span>
              </a>

              <a href={`mailto:${contact.email}`}>
                <Mail size={19} strokeWidth={1.5} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>

            </div>
          </div>
        </section>

      <div className="contact-composition">
        <section aria-labelledby="form-heading" className="contact-form-panel">

          <form onSubmit={handleContactSubmit} className="contact-form">

            <h2 id="form-heading">Send us a message</h2>

            <label>
              <span>Email address</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Your email address"
                required
                maxLength={254}
              />
            </label>

            <label>
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                placeholder="How can we help?"
                required
                maxLength={1500}
              />
            </label>

            <button type="submit">
              <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
              Send Message
            </button>

            <p className="contact-form-note">
              Demo form: messages are saved in this browser only. No email is sent.
            </p>

            {feedback && (
              <p
                role={feedback.error ? 'alert' : 'status'}
                className={feedback.error ? 'text-sm text-error' : 'text-sm text-success'}
              >
                {feedback.text}
              </p>
            )}

          </form>
        </section>

        <section aria-label="Future store location" className="contact-map">
        <iframe
          src={mapUrl}
          title="Future Lingora store location — University of Narowal New Campus"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        </section>
      </div>

    </div>
  )
}
