export const heroImages = {
  living: 'banners/living-hero.webp',
  bedroom: 'banners/bedroom-hero.webp',
  dining: 'banners/dining-hero.webp',
  craft: 'banners/craft-hero.webp',
  wishlist: 'banners/wishlist-hero.webp',
  cart: 'banners/cart-hero.webp',
}

export function collectionHero(category?: string) {
  if (category === 'bedroom') return heroImages.bedroom
  if (category === 'dining') return heroImages.dining
  return heroImages.living
}

