import { useLoaderData, Link, Form, useSearchParams, useSubmit } from 'react-router-dom'
import { useEffect } from 'react'
import { setDocumentTitle, routeMeta } from '../utils/meta'
import { PlusCircle, Pencil, Trash2, Package, Home, Shirt, BookOpen, Dumbbell, ShoppingBag, Sparkles, Search, Heart } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import FilterSidebar from '../components/FilterSidebar'

function ProductList() {
  const { products } = useLoaderData()
  const { user } = useAuth()
  const { addToCart } = useCart()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const [searchParams] = useSearchParams()
  const submit = useSubmit()

  const handleSearch = (e) => {
    const isFirstSearch = q === null
    submit(e.currentTarget.form, {
      replace: !isFirstSearch,
    })
  }

  const q = searchParams.get('q')
  const isAdmin =
    user?.app_metadata?.is_admin === true || user?.user_metadata?.is_admin === true

  useEffect(() => {
    setDocumentTitle(routeMeta.products.title)
  }, [])

  // 🔹 Helper: pick an icon based on category
  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case 'electronics':
        return <Package className="w-12 h-12 text-white" />
      case 'home':
        return <Home className="w-12 h-12 text-white" />
      case 'fashion':
        return <Shirt className="w-12 h-12 text-white" />
      case 'books':
        return <BookOpen className="w-12 h-12 text-white" />
      case 'sports':
        return <Dumbbell className="w-12 h-12 text-white" />
      default:
        return <ShoppingBag className="w-12 h-12 text-white" />
    }
  }

  // Helper: get gradient based on category
  const getCategoryGradient = (category) => {
    switch (category?.toLowerCase()) {
      case 'electronics': return 'from-cyan-500 to-blue-600'
      case 'home': return 'from-emerald-500 to-teal-600'
      case 'fashion': return 'from-pink-500 to-rose-600'
      case 'books': return 'from-amber-500 to-orange-600'
      case 'sports': return 'from-violet-500 to-purple-600'
      default: return 'from-indigo-500 to-blue-600'
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-dark transition-colors duration-300">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-float delay-300"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 animate-fade-in-up">
          <div>
            <div className="inline-block mb-3 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm shadow-sm dark:shadow-none">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 text-transparent bg-clip-text font-semibold text-sm tracking-wide uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                Explore Collection
              </span>
            </div>
            <h1 className="text-5xl font-extrabold text-light tracking-tight">
              All <span className="text-cyan-600 dark:text-cyan-400">Products</span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-auto md:mx-0 md:ml-auto md:mr-6 w-full">
            <Form id="search-form" role="search" className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
              </div>
              <input
                id="q"
                aria-label="Search products"
                placeholder="Search products..."
                type="search"
                name="q"
                defaultValue={q}
                onChange={(event) => {
                  const isFirstSearch = q === null;
                  submit(event.currentTarget.form, {
                    replace: !isFirstSearch,
                  });
                }}
                className="block w-full pl-11 pr-4 py-3 bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full leading-5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:bg-white dark:focus:bg-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 sm:text-sm transition-all shadow-sm dark:shadow-none"
              />
            </Form>
          </div>

          {isAdmin && (
            <Link
              to="/products/new"
              className="mt-6 md:mt-0 flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
            >
              <PlusCircle className="w-5 h-5" /> Add New Product
            </Link>
          )}
        </div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <FilterSidebar />
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 text-center rounded-3xl p-20 shadow-2xl dark:shadow-none animate-fade-in-up">
                <div className="w-24 h-24 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-slate-400" />
                </div>
                <h2 className="text-3xl font-bold text-light mb-4">No Products Found</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-md mx-auto text-lg">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <button
                  onClick={() => submit({})}
                  className="inline-flex items-center gap-2 bg-white dark:bg-white text-slate-900 px-8 py-3.5 rounded-full font-bold hover:bg-cyan-50 hover:scale-105 transition-all shadow-lg shadow-slate-200/50 dark:shadow-white/10"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product, index) => {
                  const gradient = getCategoryGradient(product.category)

                  return (
                    <div
                      key={product.id}
                      className="group relative bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden hover:border-cyan-500/30 dark:hover:border-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10 animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {/* Product Image / Icon Placeholder */}
                      <div className={`h-48 ${product.image_url ? 'bg-slate-100 dark:bg-slate-800' : `bg-gradient-to-br ${gradient}`} relative flex items-center justify-center overflow-hidden`}>
                        {!product.image_url && (
                          <>
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                          </>
                        )}

                        {/* Image or Icon Fallback */}
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // On error, hide image and show icon
                              e.target.style.display = 'none'
                              const parent = e.target.parentElement
                              parent.className = parent.className.replace('bg-slate-100 dark:bg-slate-800', `bg-gradient-to-br ${gradient}`)
                              const iconContainer = e.target.nextElementSibling
                              if (iconContainer) {
                                iconContainer.style.display = 'flex'
                              }
                            }}
                          />
                        ) : null}
                        <div
                          className="absolute inset-0 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                          style={{ display: product.image_url ? 'none' : 'flex' }}
                        >
                          {getCategoryIcon(product.category)}
                        </div>

                        {/* Wishlist Toggle */}
                        {!isAdmin && (
                          <button
                            onClick={() => {
                              if (isInWishlist(product.id)) {
                                removeFromWishlist(product.id)
                              } else {
                                addToWishlist(product)
                              }
                            }}
                            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 ${isInWishlist(product.id)
                              ? 'bg-white text-pink-500 shadow-lg'
                              : 'bg-black/20 text-white hover:bg-white hover:text-pink-500'
                              }`}
                          >
                            <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                          </button>
                        )}
                      </div>

                      {/* Product Body */}
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                            {product.category}
                          </div>
                          <span className="text-xl font-bold text-light tracking-tight">
                            ${product.price}
                          </span>
                        </div>

                        <h2 className="text-lg font-bold text-light mb-2 line-clamp-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {product.name || 'Unnamed Product'}
                        </h2>

                        <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm line-clamp-2 leading-relaxed min-h-[2.5rem]">
                          {product.description || 'No description provided'}
                        </p>

                        {/* Action Buttons */}
                        {isAdmin ? (
                          <div className="flex gap-2">
                            <Link
                              to={`/products/edit/${product.id}`}
                              className="flex-1 flex items-center justify-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white py-2.5 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all text-sm"
                            >
                              <Pencil className="w-4 h-4" /> Edit
                            </Link>

                            <Form
                              method="post"
                              action={`/products/delete/${product.id}`}
                              onSubmit={(e) => {
                                if (!window.confirm('Are you sure you want to delete this product?')) {
                                  e.preventDefault()
                                }
                              }}
                              className="flex-1"
                            >
                              <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 py-2.5 rounded-xl font-semibold hover:bg-red-500/20 hover:border-red-500/30 transition-all text-sm"
                              >
                                <Trash2 className="w-4 h-4" /> Delete
                              </button>
                            </Form>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              addToCart(product)
                            }}
                            className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-cyan-50 hover:scale-[1.02] transition-all shadow-lg shadow-slate-900/10 dark:shadow-white/5 text-sm"
                          >
                            <ShoppingBag className="w-4 h-4" /> Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductList
