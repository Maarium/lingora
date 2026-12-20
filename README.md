# LINGORA — Furniture & Living

> Timeless Craft. Inspired Living.

LINGORA is a premium, frontend-only furniture e-commerce
application designed for Pakistani and international markets.

## Project Overview

The project combines contemporary luxury, refined visual
design, responsive interfaces, and intuitive product discovery
with a browser-based product management dashboard.

### Reference Websites

- Kalamkaar: https://kalamkaar.com/
- Interwood: https://interwood.pk/

These websites serve as design and functional references.
LINGORA maintains its own independent brand identity.

## Project Objectives

- Deliver a premium and responsive furniture storefront.
- Implement product browsing, filtering, and search.
- Provide product details, wishlist, and shopping cart.
- Develop an admin dashboard with product CRUD operations.
- Persist application data using browser-side storage.
- Maintain a modular and scalable frontend architecture.
- Document and version-control every development milestone.

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.3.1 | User interface |
| TypeScript | 6.0.3 | Type safety |
| Vite | 8.4.4 | Build tooling |
| Tailwind CSS | 4.3.5 | Styling |
| React Router | 7.18.8 | Navigation |
| Zustand | 5.1.0 | State management |
| Motion | 15.0.3 | Animation |
| Lucide React | 1.94.0 | Icons |
| React Hook Form | 7.94.0 | Form management |
| Zod | 4.6.7 | Validation |
| idb | 8.0.4 | IndexedDB integration |
| ESLint | 10.17.0 | Code quality |

## Architecture

The application follows a modular, component-based,
client-side architecture.

Planned source organization:

    src/
      assets/
      components/
        common/
        product/
        ui/
      data/
      features/
        admin/
        cart/
        catalog/
        wishlist/
      hooks/
      layouts/
      pages/
        admin/
      services/
      store/
      styles/
      types/
      utils/

## Local Development

### Prerequisites

- Node.js 22.23.2 (verified development version)
- npm 10.9.8
- Git
- Visual Studio Code

### Installation

    git clone https://github.com/Maarium/lingora.git
    cd lingora
    npm ci
    npm run dev

Development URL: http://localhost:5173/

### Quality Commands

    npm run build
    npm run lint
    npm run preview

## Brand Identity

- Brand: LINGORA
- Tagline: Timeless Craft. Inspired Living.
- Positioning: Contemporary luxury furniture
- Primary currency: PKR
- Design direction: Quiet luxury

### Brand Palette

| Color | Hex |
|---|---|
| Ivory | #F5F1E8 |
| Sand | #D6C7B4 |
| Walnut | #594334 |
| Charcoal | #22221F |
| Champagne Gold | #B49A69 |

## Development Roadmap

- [x] Step 01: Project initialization and configuration
- [x] Step 02: Design system and reusable components
- [ ] Step 03: Premium homepage
- [ ] Step 04: Product catalog and product details
- [ ] Step 05: Shopping cart and wishlist
- [ ] Step 06: Admin dashboard and product CRUD
- [ ] Step 07: Responsive design and quality assurance
- [ ] Step 08: Production deployment and documentation

## Development Activity Log

### Step 01 — Project Initialization

**Date:** December 20, 2026

**Objective:** Establish a stable, maintainable frontend
foundation for subsequent development.

**Implementation:**

- Finalized the LINGORA brand identity.
- Verified local GitHub CLI authentication.
- Verified Node.js, npm, and Git installations.
- Initialized React and TypeScript using Vite.
- Installed application and development dependencies.
- Established modular source directory structure.
- Configured Tailwind CSS with the Vite plugin.
- Replaced the default starter interface.
- Established an initial branded application foundation.
- Created project documentation.

**Validation Results:**

| Check | Result |
|---|---|
| TypeScript compilation | Passed |
| Production build | Passed |
| ESLint | Passed |
| npm installation audit | 0 vulnerabilities reported |
| Build duration | 295 ms |
| JavaScript bundle | 219.02 kB |
| Gzipped JavaScript | 68.41 kB |
| Gzipped CSS | 2.19 kB |

**Architectural Decisions:**

- Vite selected for client-side application development.
- TypeScript selected for maintainability and type safety.
- Tailwind CSS selected for consistent responsive styling.
- IndexedDB selected for planned product persistence.
- No backend, server API, or external database.

**Status:** Implementation and validation completed.
GitHub publication is the final milestone checkpoint.

## Known Limitations

- Admin authentication will be demonstrative, not secure
  server-side authentication.
- Product changes will persist locally in the browser.
- Product data will not automatically synchronize across devices.
- Real payment processing is outside the project scope.
- Brand trademark and domain availability remain unverified.

## Version Control Strategy

Each development milestone follows:

Plan -> Develop -> Test -> Document -> Commit -> Push

Conventional commit messages will be used throughout
the development lifecycle.

## Project Ownership

GitHub: https://github.com/Maarium

Project: LINGORA — Furniture & Living

Copyright 2026 LINGORA.

### Step 02 — Premium Design System

**Date:** December 20, 2026

**Objective:** Establish a consistent, accessible and reusable
visual foundation for the LINGORA storefront.

**Implementation:**

- Established centralized Tailwind CSS design tokens.
- Defined the LINGORA luxury color palette.
- Integrated locally hosted variable fonts using Fontsource.
- Selected Cormorant Garamond for display typography.
- Selected Manrope for interface and body typography.
- Established responsive container and spacing utilities.
- Added visible keyboard focus indicators.
- Added reduced-motion accessibility preferences.
- Implemented reusable Button component.
- Implemented reusable SectionHeading component.
- Implemented reusable Logo component.
- Implemented reusable Container component.
- Integrated design components into the application foundation.

**Architectural Decisions:**

- Centralized design tokens instead of repeated color values.
- Component composition for maintainable interfaces.
- Locally hosted typography to reduce external dependencies.
- Responsive spacing and accessible interaction states.

**Previous Milestone Publication:**

- Repository: https://github.com/Maarium/lingora
- Visibility: Public
- Branch: main
- Step 01 commit: 8fd885d
- Publication status: Verified

**Initial Validation:**

- Production build: Passed.
- ESLint: Passed.
- Font asset generation: Passed.
- Initial design system build duration: 292 ms.

**Known Limitations:**

- Final storefront navigation is not implemented yet.
- Product collections and imagery are pending.
- Visual and responsive browser testing remains pending.


**Integrated Validation:** Production build and ESLint passed.

### Step 03 — Premium Storefront Homepage

**Date:** December 20, 2026

**Objective:** Develop a visually cohesive, responsive luxury
furniture storefront using the established LINGORA design system.

**Implementation:**

- Implemented responsive storefront navigation.
- Added mobile hamburger navigation.
- Developed reusable storefront layout and footer.
- Configured hash-based application routing.
- Implemented immersive photographic hero banner.
- Improved mobile hero text contrast.
- Developed three room-based collection cards.
- Introduced three featured furniture products.
- Implemented PKR price formatting.
- Developed editorial craftsmanship section.
- Generated eight original AI-assisted visual assets.
- Optimized furniture photography using WebP.
- Implemented lazy loading for below-the-fold images.
- Preserved original image assets outside the repository.
- Configured deployment-compatible image paths.

**Performance Optimization:**

- Initial six PNG assets: approximately 17 MB.
- Initial six WebP assets: approximately 1.3 MB.
- Image size reduction: approximately 92.4%.
- WebP compression quality: 85.

**Validation:**

- Production build: Passed.
- ESLint: Passed.
- Mobile visual inspection: Passed.
- All eight image assets: Visually verified.

**Previous Milestone:**

- Step 02 commit: e7770d1
- Branch: main
- Publication status: Verified.

**Known Limitations:**

- Product names and prices are demonstration data.
- Product catalog and detail pages are pending.
- Search, cart and wishlist functionality are pending.
- Admin product management is pending.
- Images are AI-generated concept assets.
- Comprehensive responsive and accessibility testing
  is scheduled for Step 07.


### Milestone 04 — Product Catalog & Product Details

**Date:** December 20, 2026

**Status:** Implementation and functional QA completed.

#### Implementation

- Established a centralized TypeScript product model.
- Implemented Zustand product state management.
- Added browser-based product persistence.
- Established product CRUD state operations.
- Created reusable product card components.
- Connected homepage featured products to the shared store.
- Implemented dynamic product detail routes.
- Added category-based product navigation.
- Implemented live product search.
- Added ascending and descending price sorting.
- Implemented stock availability filtering.
- Added out-of-stock indicators and empty-state handling.
- Expanded the inventory from 3 to 12 products.
- Integrated nine additional AI-generated furniture images.
- Optimized product imagery using WebP.
- Archived original PNG assets outside the repository.

#### Product Inventory

| Category | Total | In Stock | Out of Stock |
|----------|------:|---------:|-------------:|
| Living Room | 4 | 3 | 1 |
| Bedroom | 4 | 3 | 1 |
| Dining Room | 4 | 2 | 2 |
| Total | 12 | 8 | 4 |

#### Quality Assurance

- Production build and ESLint checks passed during development.
- All 12 product images verified.
- Category navigation verified.
- Search and price sorting verified.
- Stock availability filtering verified.
- Product detail navigation verified.
- Basic inventory persistence verified after refresh.

#### Known Limitations

- Product specifications and prices are demonstration data.
- Product imagery is AI-generated.
- Inventory persistence is browser-specific.
- Full CRUD persistence testing is scheduled for Milestone 06.
- Cart and wishlist functionality is scheduled for Milestone 05.
- Comprehensive responsive and accessibility testing remains pending.


### Milestone 05 — Shopping Cart & Wishlist

**Date:** December 20, 2026

- Implemented persistent shopping state using Zustand.
- Added cart and wishlist actions to product components.
- Implemented quantity controls and automatic PKR subtotals.
- Added product removal and cart clearing.
- Implemented dynamic shopping counters.
- Added stock-aware shopping controls.
- Created responsive cart and wishlist pages.
- Implemented demonstration checkout without payment processing.


### Milestone 06 — Administration & Product CRUD

**Date:** December 20, 2026

- Implemented a dedicated administration dashboard.
- Added demonstration login and logout.
- Implemented inventory statistics and search.
- Implemented product creation, reading, editing and deletion.
- Added product image upload and WebP compression.
- Added price, description, material and dimension management.
- Implemented stock and featured product management.
- Connected administrative changes to the storefront.
- Added JSON inventory export.
- Implemented browser-local inventory persistence.

#### Administration

Route: /#/admin

Demonstration password: lingora2026

#### Security and Storage Limitations

Authentication is demonstration-only and is not a security boundary.
Product changes are stored locally in the browser.
Uploaded images are compressed and stored as data URLs.
Browser storage quotas apply.
No backend, database or server-side authentication is implemented.


### Final QA — Bug Fixes

- Improved image URL resolution for uploaded product images.
- Added support for browser-generated image data URLs.
- Rebuilt footer navigation using React Router.
- Added route-based scroll restoration.
- Improved footer responsiveness and accessibility.


### Milestone 08 — Deployment & Project Delivery

**Date:** December 20, 2026

- Configured GitHub Pages production base path.
- Established automated CI/CD using GitHub Actions.
- Configured automated linting and production builds.
- Prepared static website deployment.
- Documented demonstration access and production limitations.

## Live Demonstration

- Storefront: https://maarium.github.io/lingora/
- Admin Dashboard: https://maarium.github.io/lingora/#/admin
- Demo Password: lingora2026
- Repository: https://github.com/Maarium/lingora

## Project Delivery Summary

LINGORA is a frontend-only premium furniture e-commerce demonstration
built with React, TypeScript, Vite, Tailwind CSS and Zustand.

Core features include responsive storefront pages, 12 initial products,
category navigation, search, filtering, sorting, product details,
shopping cart, wishlist and administrative product CRUD.

## Known Limitations

- Browser-local data persistence.
- Demonstration authentication.
- No backend or shared database.
- No real payment processing.
- Browser storage limits apply to uploaded images.
- AI-generated product imagery and demonstration specifications.
- Comprehensive production security and accessibility audits remain pending.


### Milestone 09 — Mobile Experience Optimization

**Date:** December 20, 2026

- Improved mobile typography and readability.
- Enhanced responsive container spacing.
- Improved touch target sizes.
- Optimized mobile form controls.
- Improved footer navigation accessibility.
- Refined small-screen presentation.


### Milestone 09 — Mobile Experience Optimization

**Date:** December 20, 2026

- Refined mobile shopping cart layout.
- Improved product information wrapping.
- Increased quantity control touch targets.
- Improved order summary responsiveness.
- Reduced excessive mobile section spacing.
- Improved footer typography and navigation spacing.
- Preserved existing desktop styling and shopping functionality.


### Milestone 10 — Inventory Persistence Correction

**Date:** December 20, 2026

- Upgraded product storage schema to version 3.
- Removed automatic restoration of deleted default products.
- Preserved existing administrative inventory changes.
- Improved inventory persistence.
- Verified deletion of an original catalog product.

