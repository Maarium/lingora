
import type { ReactNode } from 'react'
import Container from '../ui/Container'
import { getImageUrl } from '../../utils/formatters'

interface PageHeroProps {
  title: string
  eyebrow: string
  description?: string
  image: string
  productImage?: boolean
  productImages?: string[]
  children?: ReactNode
}

export default function PageHero({
  title,
  eyebrow,
  description,
  image,
  productImage = false,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[360px] w-full items-center overflow-hidden bg-charcoal text-white md:min-h-[460px] lg:min-h-[520px]">

      <img
        src={getImageUrl(image)}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{
          objectPosition: productImage ? 'center 65%' : 'center'
        }}
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/30 to-transparent" />

      <Container className="py-16 md:py-20 lg:px-12">
        <div className="max-w-2xl">

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-ivory">
            {eyebrow}
          </p>

          <h1 className="font-display text-5xl text-white md:text-7xl lg:text-8xl">
            {title}
          </h1>

          {description && (
            <p className="mt-6 max-w-lg text-sm leading-8 text-ivory md:text-base">
              {description}
            </p>
          )}

          {children}

        </div>
      </Container>

    </section>
  )
}
