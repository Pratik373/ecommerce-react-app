import { useLoaderData, useActionData, useParams, Form, useNavigation } from 'react-router-dom'
import { useEffect } from 'react'
import { setDocumentTitle, routeMeta } from '../utils/meta'
import { Pencil, PlusCircle, XCircle } from 'lucide-react'

function ProductForm() {
  const { id } = useParams()
  const loaderData = useLoaderData()
  const actionData = useActionData()
  const navigation = useNavigation()

  const isEditMode = !!id
  const isSubmitting = navigation.state === 'submitting'

  const product = loaderData?.product || {
    name: '',
    price: '',
    category: '',
    description: '',
    image_url: '',
  }

  useEffect(() => {
    setDocumentTitle(isEditMode ? routeMeta.productEdit.title : routeMeta.productNew.title)
  }, [isEditMode])

  return (
    <div className="max-w-2xl mx-auto p-8">
      {/* Glass Card */}
      <div className="bg-dark/60 backdrop-blur-lg border border-teal/30 shadow-2xl rounded-2xl p-8 transition-all hover:shadow-teal/30 hover:border-teal/50">
        <h1 className="text-3xl font-bold text-light mb-8 flex items-center gap-3">
          {isEditMode ? (
            <>
              <Pencil className="text-teal-400 w-7 h-7 animate-pulse" />
              Edit Product
            </>
          ) : (
            <>
              <PlusCircle className="text-teal-400 w-7 h-7 animate-pulse" />
              Add New Product
            </>
          )}
        </h1>

        {/* Error Box */}
        {actionData?.error && (
          <div className="bg-red-100/20 border border-red-400 text-red-300 px-4 py-3 rounded-lg mb-6">
            ⚠️ {actionData.error}
          </div>
        )}

        <Form method="post" className="space-y-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-light mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              defaultValue={product.name}
              required
              className="w-full px-4 py-3 bg-dark border border-gray-600 text-light rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all"
              placeholder="e.g., Laptop"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-light mb-2">
              Price ($) *
            </label>
            <input
              type="number"
              name="price"
              defaultValue={product.price}
              required
              min="0"
              step="0.01"
              className="w-full px-4 py-3 bg-dark border border-gray-600 text-light rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all"
              placeholder="e.g., 999"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-light mb-2">
              Category *
            </label>
            <select
              name="category"
              defaultValue={product.category}
              required
              className="w-full px-4 py-3 bg-dark border border-gray-600 text-light rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all"
            >
              <option value="">Select a category</option>
              <option value="Electronics">Electronics</option>
              <option value="Home">Home</option>
              <option value="Fashion">Fashion</option>
              <option value="Sports">Sports</option>
              <option value="Books">Books</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-light mb-2">
              Description *
            </label>
            <textarea
              name="description"
              defaultValue={product.description}
              required
              rows="4"
              className="w-full px-4 py-3 bg-dark border border-gray-600 text-light rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all resize-none"
              placeholder="Enter product description..."
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-semibold text-light mb-2">
              Image URL (optional)
            </label>
            <input
              type="url"
              name="image_url"
              defaultValue={product.image_url}
              className="w-full px-4 py-3 bg-dark border border-gray-600 text-light rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all"
              placeholder="https://example.com/image.jpg"
            />
            {product.image_url && (
              <div className="mt-3">
                <p className="text-xs text-gray-400 mb-2">Preview:</p>
                <img
                  src={product.image_url}
                  alt="Product preview"
                  className="w-32 h-32 object-cover rounded-lg border border-gray-600"
                  onError={(e) => e.target.style.display = 'none'}
                />
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-6">
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-3 px-6 rounded-lg font-semibold shadow-md hover:shadow-teal-500/30 hover:scale-105 transition-all disabled:bg-gray-600 disabled:text-gray-300 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? 'Saving...'
                : isEditMode
                  ? (
                    <>
                      <Pencil className="w-5 h-5" />
                      Update Product
                    </>
                  )
                  : (
                    <>
                      <PlusCircle className="w-5 h-5" />
                      Create Product
                    </>
                  )}
            </button>

            {/* Cancel Button */}
            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-6 rounded-lg font-semibold shadow-md hover:shadow-gray-500/30 hover:scale-105 transition-all"
            >
              <XCircle className="w-5 h-5" />
              Cancel
            </button>
          </div>
        </Form>
      </div>

      {/* Tip Section */}
      <div className="mt-6 bg-teal-50/10 border-l-4 border-teal-400 p-4 rounded-md">
        <p className="text-sm text-gray-300">
          <strong>💡 Tip:</strong>{' '}
          {isEditMode
            ? 'You’re using useParams() to get the product ID from the URL.'
            : 'After creating, you’ll be redirected using useNavigate()!'}
        </p>
      </div>
    </div>
  )
}

export default ProductForm
