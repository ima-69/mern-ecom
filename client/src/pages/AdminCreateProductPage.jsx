import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../app/hooks'
import apiClient from '../services/apiClient'
import { fetchProducts } from '../features/products/productSlice'

const initialFormState = {
  name: '',
  description: '',
  price: '',
  category: '',
  brand: '',
  countInStock: '',
  isFeatured: false,
}

const AdminCreateProductPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [form, setForm] = useState(initialFormState)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    setImageFile(file || null)

    if (file) {
      setImagePreview(URL.createObjectURL(file))
    } else {
      setImagePreview('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!imageFile) {
      setError('Please upload a product image')
      return
    }

    try {
      setStatus('loading')
      setError(null)

      const formData = new FormData()
      formData.append('name', form.name)
      formData.append('description', form.description)
      formData.append('price', form.price)
      formData.append('category', form.category)
      formData.append('brand', form.brand)
      formData.append('countInStock', form.countInStock)
      formData.append('isFeatured', form.isFeatured)
      formData.append('image', imageFile)

      await apiClient.post('/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      setStatus('succeeded')
      setForm(initialFormState)
      setImageFile(null)
      setImagePreview('')
      dispatch(fetchProducts())
      navigate('/')
    } catch (err) {
      setStatus('failed')
      setError(err.response?.data?.message || 'Failed to create product')
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Add new product</h1>
        <p className="text-sm text-slate-600">Upload an image and fill the product details to add it to the store.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Product name
              <input
                name="name"
                value={form.name}
                onChange={handleInputChange}
                required
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Price (₹)
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Category
              <input
                name="category"
                value={form.category}
                onChange={handleInputChange}
                required
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Brand
              <input
                name="brand"
                value={form.brand}
                onChange={handleInputChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Stock count
              <input
                type="number"
                name="countInStock"
                value={form.countInStock}
                onChange={handleInputChange}
                required
                min="0"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleInputChange} />
              Featured product
            </label>
          </div>

          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleInputChange}
              required
              rows={5}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
          {error && <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-600">{error}</p>}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex w-full justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400 md:w-auto"
          >
            {status === 'loading' ? 'Uploading product...' : 'Create product'}
          </button>
        </div>

        <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Product image</h2>
            <p className="text-xs text-slate-500">Upload JPG, PNG, or WEBP image. Recommended size 800×800px.</p>
          </div>
          <label
            htmlFor="product-image"
            className="flex h-48 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-white text-sm text-slate-500 hover:border-emerald-500 hover:text-emerald-600"
          >
            <input id="product-image" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="h-full w-full rounded-lg object-cover" />
            ) : (
              <span>Select product image</span>
            )}
          </label>
          {imageFile ? (
            <div className="rounded-lg bg-white p-3 text-xs text-slate-500">
              <p>{imageFile.name}</p>
              <p>{(imageFile.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : null}
        </div>
      </form>
    </section>
  )
}

export default AdminCreateProductPage

