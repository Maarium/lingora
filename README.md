# LINGORA — Furniture & Living

> Timeless Craft. Inspired Living.

A premium, responsive, frontend-only furniture e-commerce application
built with React, TypeScript, Tailwind CSS and Zustand.

## Live Demonstration

https://maarium.github.io/lingora/

## Key Features

### Storefront
- Premium homepage and dynamic furniture collections.
- Responsive product cards with optimized WebP images.
- Dynamic category creation and removal.
- Additional categories organized in a More dropdown.
- Live search, category filtering and product sorting.
- Product details and stock availability.
- Responsive mobile, tablet and desktop interfaces.
- Contact page with an interactive map of the planned store location at the University of Narowal and directions.

### Shopping Cart and Wishlist
- Add and remove products.
- Product quantity management.
- Automatic subtotal calculation.
- Persistent shopping cart and wishlist.
- Dynamic shopping counters.
- Demonstration checkout.

### Admin Dashboard
- Demonstration password authentication.
- Product CRUD operations.
- Dynamic category management.
- Image uploads and automatic WebP compression.
- Manual numeric price input without increment/decrement controls.
- Inventory search and stock management.
- Featured product management.
- JSON inventory export.
- Input validation.

### SEO and Accessibility
- Dynamic page titles and meta descriptions.
- Open Graph metadata.
- Product structured data for demonstration content.
- Homepage XML sitemap and favicon.
- Semantic HTML and descriptive image alternative text.
- Keyboard navigation and visible focus indicators.
- Responsive design and reduced-motion support.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Vite | Build tooling |
| React Router | Navigation |
| Zustand | Centralized state management |
| LocalStorage | Browser-side persistence |
| Canvas API | Image processing |
| Lucide React | Icons |
| Fontsource | Typography |
| ESLint | Code quality |
| GitHub Actions | CI/CD |
| GitHub Pages | Deployment |

## Architecture

    React Components
           |
    Zustand Stores
           |
    Persist Middleware
           |
    Browser LocalStorage

The Product Store manages inventory and product CRUD operations.
The Shopping Store manages cart and wishlist functionality.
Categories are generated automatically from active product inventory.

## Project Structure

    lingora/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── data/
    │   ├── hooks/
    │   ├── layouts/
    │   ├── pages/
    │   ├── store/
    │   ├── styles/
    │   ├── types/
    │   └── utils/
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── README.md

## Installation

    git clone https://github.com/Maarium/lingora.git
    cd lingora
    npm ci
    npm run dev

Open the local URL displayed by Vite.

## Development Commands

| Command | Purpose |
|---|---|
| npm run dev | Start development server |
| npm run build | Production build and TypeScript validation |
| npm run lint | Code quality validation |
| npm run preview | Preview production build |

## Design System

| Color | Hex |
|---|---|
| Ivory | #F5F1E8 |
| Sand | #D6C7B4 |
| Walnut | #594334 |
| Charcoal | #22221F |
| Champagne Gold | #B49A69 |

Typography:
- Cormorant Garamond.
- Manrope.

## Performance Optimization

- Optimized WebP images.
- Lazy loading of product photographs.
- Locally hosted fonts.
- Reusable components.
- Lazy-loaded admin dashboard.
- Optimized production bundles.

## Deployment

Static hosting through GitHub Pages with GitHub Actions
for automated build and deployment.

## Project Limitations

- Frontend-only academic and portfolio project.
- No backend or external database.
- No real payment processing.
- Demonstration-level authentication.
- Browser-specific data persistence.
- Browser storage limits apply.
- Bundled product images include AI-generated concept assets.
- Hash-based routing limits independent page indexing.

## Project Ownership

- Project: LINGORA — Furniture & Living
- GitHub: https://github.com/Maarium/lingora
- Year: 2026

---

LINGORA — Timeless Craft. Inspired Living.
