import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Package, LogOut, Download } from 'lucide-react'
import { useProductStore } from '../../store/productStore'
import { formatPrice, getImageUrl } from '../../utils/formatters'
import type { Product, ProductCategory } from '../../types/product'
import { useCategories, getCategoryLabel } from '../../hooks/useCategories'

const emptyForm = {
  name: '',
  category: '' as ProductCategory,
  price: 0,
  description: '',
  material: '',
  dimensions: '',
  image: '',
  featured: false,
  inStock: true,
}

const inputClass = 'w-full rounded-sm border border-line bg-white px-4 py-3 text-sm outline-none focus:border-gold'
const buttonClass = 'inline-flex items-center justify-center gap-2 bg-walnut px-5 py-3 text-sm font-semibold text-white hover:bg-charcoal'

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProductStore()
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)

  const inventoryCategories = useCategories()
  const categories = [...new Set([...inventoryCategories, form.category].filter(Boolean))]
  const [newCategory, setNewCategory] = useState('')
  const [showCategoryInput, setShowCategoryInput] = useState(false)

  function addCategory() {
    const category = newCategory.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!category || category === '__new__' || /[/\\?#]/.test(category)) {
      setError('Enter a category name without slashes, question marks or hash symbols.')
      return
    }

    const existing = inventoryCategories.find(item => item.toLowerCase() === category)
    setForm(previous => ({ ...previous, category: existing ?? category }))
    setNewCategory('')
    setShowCategoryInput(false)
    setError('')
  }

  function login(event: FormEvent) {
    event.preventDefault()
    if (password === 'lingora2026') {

      setAuthenticated(true)
      setError('')
    } else {
      setError('Incorrect demonstration password.')
    }
  }

  function logout() {

    setAuthenticated(false)
    setPassword('')
  }

  function createProduct() {
  setEditing(null)
  setForm({ ...emptyForm, category: inventoryCategories[0] ?? '' })
  setError('')
  setNotice('')
  setShowCategoryInput(false)
  setNewCategory('')
  setFormOpen(true)
}

  function editProduct(product: Product) {

    setShowCategoryInput(false)
setNewCategory('')

    setEditing(product.id)
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      material: product.material,
      dimensions: product.dimensions,
      image: product.image,
      featured: product.featured,
      inStock: product.inStock,
    })
    setError('')
    setFormOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function uploadImage(file: File) {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.')
      return
    }
    setUploading(true)
    setError('')
    try {
      const bitmap = await createImageBitmap(file)
      const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(bitmap.width * scale))
      canvas.height = Math.max(1, Math.round(bitmap.height * scale))
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Image processing unavailable')
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
      bitmap.close()
      setForm((previous) => ({
        ...previous,
        image: canvas.toDataURL('image/webp', 0.78),
      }))
    } catch {
      setError('Unable to process this image.')
    } finally {
      setUploading(false)
    }
  }

  function saveProduct(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (showCategoryInput || !form.category.trim()) {
      setError('Choose a category or click Add to confirm a new category.')
      return
    }
    if (!form.name.trim() || !form.image.trim() || !Number.isFinite(form.price) || form.price <= 0) {
      setError('Name, Image and a positive price are required.')
      return
    }

    const now = new Date().toISOString()

    try {
      const existing = editing
        ? products.find((product) => product.id === editing)
        : undefined

      const product: Product = {
        ...form,
        name: form.name.trim(),
        id: editing ?? crypto.randomUUID(),
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      }

      if (editing) {
        updateProduct(editing, product)
      } else {
        addProduct(product)
      }

      setNotice(editing ? 'Product updated successfully.' : 'Product created successfully.')
      setFormOpen(false)
      setEditing(null)
    } catch {
      setError('Unable to save. Browser storage may be full.')
    }
  }

  function removeProduct(product: Product) {
    if (window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      deleteProduct(product.id)
      setNotice('Product deleted successfully.')
      if (editing === product.id) setFormOpen(false)
    }
  }

  function exportInventory() {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'lingora-inventory.json'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory p-5">
        <form onSubmit={login} className="w-full max-w-md border border-line bg-cream p-10 shadow-soft">
          <p className="eyebrow">LINGORA</p>
          <h1 className="my-5 font-display text-4xl">Admin Access</h1>
          <p className="mb-6 text-sm text-muted">Manage your furniture collection.</p>
          <label htmlFor="admin-password" className="mb-2 block text-sm">Password</label>
          <input
            type="password"
            id="admin-password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
            required
          />
          {error && <p role="alert" className="mt-3 text-sm text-error">{error}</p>}
          <button className={`${buttonClass} mt-5 w-full`}>Sign in</button>
          <p className="mt-5 text-xs text-muted">Demonstration access only. Not production authentication.</p>
          <Link to="/" className="mt-5 block text-sm underline">Return to storefront</Link>
        </form>
      </div>
    )
  }

  const visible = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-ivory">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-charcoal px-6 py-5 text-white">
        <div>
          <h1 className="font-display text-3xl tracking-widest">LINGORA</h1>
          <p className="text-xs text-sand">Administration</p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <Link to="/">View storefront</Link>
          <button onClick={logout} className="flex items-center gap-2"><LogOut size={17} /> Logout</button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10">
        <p className="eyebrow">Management console</p>
        <h2 className="mb-8 font-display text-5xl">Inventory Dashboard</h2>

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            ['Total products', products.length],
            ['In stock', products.filter((p) => p.inStock).length],
            ['Out of stock', products.filter((p) => !p.inStock).length],
            ['Featured', products.filter((p) => p.featured).length],
          ].map(([label, value]) => (
            <div key={label} className="border border-line bg-cream p-5">
              <Package size={20} className="mb-3 text-gold" />
              <p className="text-sm text-muted">{label}</p>
              <p className="font-display text-4xl">{value}</p>
            </div>
          ))}
        </div>

        {notice && <p role="status" className="mb-5 text-sm text-success">{notice}</p>}

        <div className="mb-6 flex flex-wrap gap-3">
          <button onClick={createProduct} className={buttonClass}><Plus size={18} /> Add product</button>
          <button onClick={exportInventory} className="flex items-center gap-2 border border-line px-5 py-3 text-sm"><Download size={17} /> Export inventory</button>
        </div>

        {formOpen && (
          <form onSubmit={saveProduct} className="mb-10 border border-line bg-cream p-6">
            <h3 className="mb-6 font-display text-3xl">{editing ? 'Edit product' : 'Create product'}</h3>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm">Product name
                <input required className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
             <div className="space-y-2 text-sm">
  <label htmlFor="product-category">Category</label>

  <select
    id="product-category"
    className={`${inputClass} capitalize`}
    value={showCategoryInput ? '__new__' : form.category}
    onChange={(e) => {
      if (e.target.value === '__new__') {
        setShowCategoryInput(true)
      } else {
        setShowCategoryInput(false)
        setForm({
          ...form,
          category: e.target.value,
        })
      }
    }}
  >
    {!form.category && <option value="">Choose a category</option>}
    {categories.map((category) => (
      <option key={category} value={category}>
        {getCategoryLabel(category)}
      </option>
    ))}

    <option value="__new__">
      + Add New Category
    </option>
  </select>

  {showCategoryInput && (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Enter new category"
        aria-label="New category name"
        onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); addCategory() } }}
        className={inputClass}
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
      />

      <button
        type="button"
        className={buttonClass}
        onClick={addCategory}
      >
        Add
      </button>
    </div>
  )}
</div>

              <label className="space-y-2 text-sm">Price (PKR)
<input
  required
  type="text" pattern="[0-9]+([.][0-9]{1,2})?" inputMode="decimal"
  className={`${inputClass} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
  value={form.price || ''}
  onChange={(e) =>
    setForm({ ...form, price: Number(e.target.value) })
  }
/>              </label>
              <label className="space-y-2 text-sm">Material
                <input className={inputClass} value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} />
              </label>
              <label className="space-y-2 text-sm">Dimensions
                <input className={inputClass} value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} />
              </label>
              <label className="space-y-2 text-sm">Upload product image
                <input type="file" accept="image/*" className={inputClass} onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) void uploadImage(file)
                }} />
              </label>
              <label className="space-y-2 text-sm md:col-span-2">Description
                <textarea rows={4} className={inputClass} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </label>
              {form.image && <img src={getImageUrl(form.image)} alt="Product preview" className="h-40 w-full object-contain bg-white" />}
              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.inStock} onChange={(e) => setForm({ ...form, inStock: e.target.checked })} /> In stock
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured product
                </label>
              </div>
            </div>
            {error && <p role="alert" className="mt-4 text-sm text-error">{error}</p>}
            <div className="mt-6 flex gap-3">
              <button disabled={uploading} className={`${buttonClass} disabled:opacity-40`}>{uploading ? 'Processing image...' : 'Save product'}</button>
              <button type="button" onClick={() => setFormOpen(false)} className="border border-line px-5 py-3 text-sm">Cancel</button>
            </div>
          </form>
        )}

        <input className={`${inputClass} mb-5`} placeholder="Search inventory..." value={search} onChange={(e) => setSearch(e.target.value)} />

        <div className="overflow-x-auto border border-line bg-cream">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-sand">
              <tr>
                {['Product', 'Category', 'Price', 'Stock', 'Actions'].map((label) => (
                  <th key={label} className="p-4">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((product) => (
                <tr key={product.id} className="border-b border-line">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={getImageUrl(product.image)} alt={product.name} className="h-16 w-16 shrink-0 object-contain bg-white" />
                      <div>
                        <strong>{product.name}</strong>
                        {product.featured && <p className="text-xs text-walnut">Featured</p>}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 capitalize">{product.category}</td>
                  <td className="p-4">{formatPrice(product.price)}</td>
                  <td className={`p-4 ${product.inStock ? 'text-success' : 'text-error'}`}>{product.inStock ? 'In stock' : 'Out of stock'}</td>
                  <td className="p-4">
                    <div className="flex gap-3">
                      <button aria-label={`Edit ${product.name}`} onClick={() => editProduct(product)} className="p-2 text-walnut"><Pencil size={18} /></button>
                      <button aria-label={`Delete ${product.name}`} onClick={() => removeProduct(product)} className="p-2 text-error"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <p className="p-8 text-center text-muted">No products found.</p>}
        </div>
        <p className="mt-6 text-xs text-muted">Local demonstration dashboard. Changes are stored in this browser only.</p>
      </main>
    </div>
  )
}
