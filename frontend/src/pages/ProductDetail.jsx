import { useEffect, useState } from 'react'
import { useLoaderData, Link, useNavigate } from 'react-router-dom'
import { setDocumentTitle } from '../utils/meta'
import { getCategoryById } from '../data/categories'
import { ArrowLeft, ShoppingCart, Plus, Minus, Package } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import ReviewList from '../components/ReviewList'
import ReviewForm from '../components/ReviewForm'

function ProductDetail() {
  const { product } = useLoaderData()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [reviewsKey, setReviewsKey] = useState(0)

  const category = getCategoryById(product.category)
  const Icon = category?.icon || Package

  useEffect(() => {
    setDocumentTitle(product.name)
  }, [product.name])

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  const incrementQuantity = () => setQuantity(q => q + 1)
  const decrementQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1))

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Back Button */}
      <Link
        to={`/categories/${product.category.toLowerCase()}`}
        className="inline-flex items-center gap-2 text-slate-600 dark:text-light/70 hover:text-cyan-600 dark:hover:text-teal-400 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to {category?.name || 'Products'}
      </Link>

      {/* Product Detail Card */}
      <div className="bg-white/80 dark:bg-dark/60 backdrop-blur-md border border-slate-200 dark:border-gray-700 rounded-2xl shadow-xl dark:shadow-none overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image/Icon Section */}
          <div className={`bg-gradient-to-br ${category?.gradient || 'from-gray-500/60 to-gray-700/60'} p-16 flex items-center justify-center relative overflow-hidden`}>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
            <div className={`${category?.bgColor || 'bg-gray-500/20'} p-12 rounded-3xl relative z-10 shadow-2xl`}>
              <Icon className={`w-40 h-40 ${category?.iconColor || 'text-gray-400'}`} />
            </div>
          </div>

          {/* Product Info Section */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              {/* Category Badge */}
              <span className={`inline-block ${category?.bgColor || 'bg-gray-500/20'} ${category?.iconColor || 'text-gray-400'} text-sm font-semibold px-4 py-2 rounded-full border ${category?.borderColor || 'border-gray-400/30'} mb-4`}>
                {product.category}
              </span>

              {/* Product Name */}
              <h1 className="text-4xl font-bold text-light mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Description */}
              <p className="text-slate-600 dark:text-light/80 text-lg mb-6 leading-relaxed">
                {product.description || 'No description available for this product.'}
              </p>

              {/* Price */}
              <div className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 border border-teal-400/30 rounded-xl p-6 mb-6">
                <p className="text-slate-600 dark:text-light/70 text-sm mb-1">Price</p>
                <p className="text-5xl font-bold text-teal-600 dark:text-teal-400">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-light font-semibold">Quantity:</span>
                <div className="flex items-center gap-3 bg-slate-100 dark:bg-grey border border-slate-300 dark:border-gray-600 rounded-lg p-1">
                  <button
                    onClick={decrementQuantity}
                    className="bg-white dark:bg-dark hover:bg-cyan-500 dark:hover:bg-teal-500 text-slate-900 dark:text-light p-2 rounded transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-light font-bold text-xl w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQuantity}
                    className="bg-white dark:bg-dark hover:bg-cyan-500 dark:hover:bg-teal-500 text-slate-900 dark:text-light p-2 rounded transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-slate-600 dark:text-light/70">
                  Total: <span className="text-teal-600 dark:text-teal-400 font-bold text-xl">${(product.price * quantity).toFixed(2)}</span>
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all ${addedToCart
                    ? 'bg-green-500 text-white'
                    : 'bg-cyan-500 text-white dark:text-dark hover:bg-cyan-400 hover:scale-105'
                    }`}
                >
                  <ShoppingCart className="w-6 h-6" />
                  {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-teal-500 text-white dark:text-dark font-bold py-4 rounded-xl text-lg hover:bg-teal-400 hover:scale-105 transition-all"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-8 bg-white/80 dark:bg-dark/60 backdrop-blur-md border border-slate-200 dark:border-teal/30 rounded-2xl p-8 shadow-sm dark:shadow-none">
        <h2 className="text-2xl font-bold text-light mb-4">Product Details</h2>
        <div className="grid md:grid-cols-3 gap-6 text-slate-600 dark:text-light/80">
          <div>
            <p className="text-sm text-slate-500 dark:text-light/60 mb-1">Product ID</p>
            <p className="font-semibold">#{product.id}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-light/60 mb-1">Category</p>
            <p className="font-semibold">{product.category}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-light/60 mb-1">Availability</p>
            <p className="font-semibold text-green-600 dark:text-green-400">In Stock</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white/80 dark:bg-dark/60 backdrop-blur-md border border-slate-200 dark:border-teal/30 rounded-2xl p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold text-light mb-6">Customer Reviews</h2>
            <ReviewList key={reviewsKey} productId={product.id} />
          </div>
        </div>
        <div>
          <ReviewForm productId={product.id} onReviewSubmitted={() => setReviewsKey(k => k + 1)} />
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
