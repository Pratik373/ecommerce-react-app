import { useEffect } from 'react'
import { useLoaderData, Link, useParams } from 'react-router-dom'
import { setDocumentTitle } from '../utils/meta'
import { getCategoryById } from '../data/categories'
import { ArrowLeft, ShoppingCart } from 'lucide-react'
import { useCart } from '../contexts/CartContext'

function CategoryProducts() {
  const { products } = useLoaderData()
  const { categoryId } = useParams()
  const category = getCategoryById(categoryId)
  const { addToCart } = useCart()

  useEffect(() => {
    setDocumentTitle(`${category?.name || 'Category'} Products`)
  }, [category])

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto p-6 text-center">
        <h1 className="text-3xl font-bold text-light mb-4">Category Not Found</h1>
        <Link to="/categories" className="text-teal-400 hover:underline">
          Back to Categories
        </Link>
      </div>
    )
  }

  const Icon = category.icon

  const handleAddToCart = (product, e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
    
    // Show a brief success indication
    const button = e.currentTarget
    const originalText = button.innerHTML
    button.innerHTML = '✓ Added!'
    button.classList.add('bg-green-500')
    
    setTimeout(() => {
      button.innerHTML = originalText
      button.classList.remove('bg-green-500')
    }, 1500)
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Back Button */}
      <Link
        to="/categories"
        className="inline-flex items-center gap-2 text-light/70 hover:text-teal-400 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Categories
      </Link>

      {/* Category Header */}
      <div className={`bg-dark/60 backdrop-blur-md border ${category.borderColor} rounded-2xl p-8 mb-10 shadow-lg`}>
        <div className="flex items-center gap-6">
          <div className={`${category.bgColor} p-6 rounded-2xl`}>
            <Icon className={`w-16 h-16 ${category.iconColor}`} />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-light mb-2">{category.name}</h1>
            <p className="text-light/70 text-lg">{category.description}</p>
            <p className="text-teal-400 mt-2 font-semibold">
              {products.length} {products.length === 1 ? 'Product' : 'Products'} Available
            </p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="bg-dark/60 backdrop-blur-md border border-teal/30 text-center rounded-2xl p-16 shadow-xl">
          <Icon className={`w-20 h-20 ${category.iconColor} mx-auto mb-4 opacity-50`} />
          <h2 className="text-3xl font-semibold text-light mb-4">No Products Yet</h2>
          <p className="text-gray-400 mb-8">
            Products in this category will appear here soon!
          </p>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 bg-teal-500 text-dark px-6 py-3 rounded-lg font-semibold hover:bg-teal-400 hover:scale-105 transition-all"
          >
            Browse Other Categories
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="group bg-dark/60 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg hover:shadow-teal/20 hover:border-teal/40 transition-all duration-300 overflow-hidden"
            >
              {/* Product Image/Icon */}
              <div className={`bg-gradient-to-r ${category.gradient} h-48 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Icon className={`w-20 h-20 ${category.iconColor} group-hover:scale-110 transition-transform relative z-10`} />
              </div>

              {/* Product Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-light mb-2 truncate group-hover:text-teal-400 transition-colors">
                  {product.name}
                </h3>

                <p className="text-light/70 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
                  {product.description || 'No description available'}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-block ${category.bgColor} ${category.iconColor} text-xs font-semibold px-3 py-1 rounded-full border ${category.borderColor}`}>
                    {product.category}
                  </span>
                  <span className="text-2xl font-bold text-teal-400">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Link
                    to={`/products/${product.id}`}
                    className="flex-1 bg-cyan-500/80 text-white py-2.5 rounded-lg font-medium hover:bg-cyan-400/90 hover:scale-105 transition-all text-center"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    className="bg-teal-500 text-dark p-2.5 rounded-lg hover:bg-teal-400 hover:scale-105 transition-all"
                    title="Add to Cart"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default CategoryProducts
