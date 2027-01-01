import { lazy, Suspense } from 'react'
import SiteMetadata from './components/common/SiteMetadata'
import ScrollToTop from './components/common/ScrollToTop'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import CatalogPage from './pages/CatalogPage'
import {
  HashRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom'
import StorefrontLayout from './layouts/StorefrontLayout'
import HomePage from './pages/HomePage'

const AdminPage = lazy(() => import('./pages/admin/AdminPage'))

function PendingPage({ title }: { title: string }) {
  return (
    <section className="page-container py-28 text-center">
      <p className="eyebrow mb-5">Lingora Furniture & Living</p>
      <h1 className="text-5xl md:text-7xl">{title}</h1>
      <p className="mt-6 text-muted">
        This section is currently under development.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block border-b border-walnut pb-2 text-sm text-walnut"
      >
        Return to homepage
      </Link>
    </section>
  )
}

function App() {
  return (
    <HashRouter>
      <SiteMetadata />
<ScrollToTop />
      <Routes>
<Route path="/admin" element={
            <Suspense fallback={<div role="status" className="p-8 text-center">Loading dashboard…</div>}>
              <AdminPage />
            </Suspense>
          } />
        <Route element={<StorefrontLayout />}>
          <Route index element={<HomePage />} />
          <Route path="collections" element={<CatalogPage />} />
          <Route path="collections/:category" element={<CatalogPage />} />
          <Route path="products/:id" element={<ProductDetailsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="search" element={<CatalogPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<PendingPage title="Page Not Found" />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
