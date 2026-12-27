# LINGORA — Furniture & Living

> Timeless Craft. Inspired Living.

A premium, responsive, frontend-only furniture e-commerce application
developed using React, TypeScript, Tailwind CSS and Zustand.

## Live Demonstration

- Website: https://maarium.github.io/lingora/
- Repository: https://github.com/Maarium/lingora

## Project Overview

LINGORA combines contemporary luxury design with interactive
product discovery, shopping functionality and browser-based
inventory management.

## Key Features

### Storefront

- Premium homepage and dynamic furniture collections.
- Responsive product cards and optimized WebP images.
- Dynamic category creation and removal.
- Additional categories organized in a More dropdown.
- Live product search with suggestions.
- Category filtering, price sorting and stock filtering.
- Dedicated product details pages.
- Responsive mobile, tablet and desktop layouts.

### Cart and Wishlist

- Add and remove products.
- Product quantity management.
- Automatic subtotal calculation.
- Persistent shopping cart and wishlist.
- Dynamic shopping counters.
- Demonstration checkout.

### Admin Dashboard

- Demonstration password authentication.
- Product creation, reading, updating and deletion.
- Dynamic category management.
- Product image upload and WebP compression.
- Manual price entry without increment/decrement controls.
- Inventory search and stock management.
- Featured product management.
- JSON inventory export.
- Input validation.

### SEO and Accessibility

- Dynamic page titles and meta descriptions.
- Open Graph metadata.
- Product structured data for demonstration content.
- Homepage XML sitemap.
- Semantic HTML and image alternative text.
- Keyboard accessibility and visible focus indicators.
- Responsive interface design.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Vite | Development and build |
| React Router | Client-side routing |
| Zustand | Global state management |
| LocalStorage | Browser-side persistence |
| Canvas API | Image processing |
| Lucide React | Icons |
| Fontsource | Local fonts |
| ESLint | Code quality |
| GitHub Actions | CI/CD |
| GitHub Pages | Deployment |

## Architecture

    React Components
           |
    Zustand State Management
           |
    Persist Middleware
           |
    Browser LocalStorage

The Product Store manages inventory and CRUD operations.
The Shopping Store manages cart and wishlist functionality.

Categories are automatically derived from active product inventory.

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

Open the URL displayed by Vite.

## Available Commands

| Command | Purpose |
|---|---|
| npm run dev | Start development server |
| npm run build | Build production application |
| npm run lint | Validate code quality |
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
- Cormorant Garamond for headings.
- Manrope for body text and interface elements.

## Performance Optimization

- WebP image optimization.
- Lazy loading.
- Local typography.
- Reusable components.
- Lazy-loaded administration dashboard.
- Optimized production bundles.

## Project Limitations

- Frontend-only academic and portfolio project.
- No server or external database.
- No real payment processing.
- Demonstration authentication only.
- Data persistence is browser-specific.
- Browser storage limits apply.
- Bundled product images include AI-generated concept assets.
- Hash-based routing limits independent product page indexing.

## Deployment

The project uses GitHub Pages for static hosting
and GitHub Actions for automated deployment.

## Project Ownership

- Project: LINGORA — Furniture & Living
- GitHub: https://github.com/Maarium
- Year: 2026

---

LINGORA — Timeless Craft. Inspired Living.
