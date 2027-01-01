import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useProductStore } from '../../store/productStore'
import { initialProducts } from '../../data/products'
import { getCategoryLabel, getImageUrl } from '../../utils/formatters'

const siteUrl = 'https://maarium.github.io/lingora/'
const brand = 'LINGORA'

const defaultDescription =
  'Discover thoughtfully designed living room, bedroom and dining furniture from LINGORA.'

function setMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let node = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  )

  if (!node) {
    node = document.createElement('meta')
    node.setAttribute(attribute, key)
    document.head.appendChild(node)
  }

  node.content = content
}

function decode(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export default function SiteMetadata() {
  const { pathname, search } = useLocation()
  const products = useProductStore(state => state.products)

  useEffect(() => {
    let title = 'Premium Furniture & Living'
    let description = defaultDescription
    let privatePage = false
    let image = `${siteUrl}images/banners/hero.webp`

    const existingSchema = document.getElementById('lingora-product-schema')
    existingSchema?.remove()

    if (pathname.startsWith('/collections/')) {
      const category = decode(pathname.slice('/collections/'.length))
      const label = getCategoryLabel(category)

      title = `${label} Furniture`
      description = `Explore the ${label} furniture collection from LINGORA.`

      privatePage = !products.some(product => product.category === category)

    } else if (pathname === '/collections') {
      title = 'Furniture Collections'
      description = 'Browse our complete furniture collection, including living, bedroom and dining furniture.'

    } else if (pathname.startsWith('/products/')) {
      const id = decode(pathname.slice('/products/'.length))
      const product = products.find(item => item.id === id)

      if (product) {
        title = product.name
        description = product.description || `${product.name} from LINGORA.`

        const original = initialProducts.find(item =>
          item.id === product.id &&
          item.name === product.name &&
          item.image === product.image
        )

        if (original && !/^(data:|blob:|https?:)/i.test(product.image)) {
          image = new URL(getImageUrl(product.image), siteUrl).href

          const script = document.createElement('script')
          script.id = 'lingora-product-schema'
          script.type = 'application/ld+json'

          script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image,
            brand: {
              '@type': 'Brand',
              name: brand,
            },
            material: product.material,
            sku: product.id,
          })

          document.head.appendChild(script)
        }
      } else {
        title = 'Product Not Found'
        privatePage = true
      }

    } else if (pathname === '/about') {
      title = 'About Us'
      description = 'Discover the design philosophy and inspiration behind LINGORA furniture.'

    } else if (pathname === '/contact') {
      title = 'Contact Us'
      description = 'Explore the future LINGORA store location at the University of Narowal and get directions.'

    } else if (pathname === '/wishlist') {
      title = 'Your Wishlist'
      privatePage = true

    } else if (pathname === '/cart') {
      title = 'Your Shopping Bag'
      privatePage = true

    } else if (pathname === '/admin') {
      title = 'Admin Dashboard'
      privatePage = true

    } else if (pathname === '/search') {
      title = 'Search Furniture'
      privatePage = true

    } else if (pathname !== '/') {
      title = 'Page Not Found'
      privatePage = true
    }

    if (new URLSearchParams(search).has('q')) {
      title = 'Search Results'
      privatePage = true
    }

    const fullTitle = `${title} | ${brand}`
    description = description.replace(/\s+/g, ' ').trim().slice(0, 160)

    document.title = fullTitle

    setMeta('name', 'description', description)
    setMeta('name', 'robots', privatePage ? 'noindex, follow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:site_name', brand)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

  }, [pathname, search, products])

  return null
}
