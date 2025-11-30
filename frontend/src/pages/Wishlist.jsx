import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { setDocumentTitle } from '../utils/meta'
import { useWishlist } from '../contexts/WishlistContext'
import { useCart } from '../contexts/CartContext'
import { useToast } from '../contexts/ToastContext'
import { getCategoryById } from '../data/categories'
import { Heart, ShoppingBag, Trash2, Package } from 'lucide-react'

export default function Wishlist() {
    const { wishlist, loading, removeFromWishlist } = useWishlist()
    const { addToCart } = useCart()
    const toast = useToast()

    useEffect(() => {
        setDocumentTitle('My Wishlist')
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
            </div>
        )
    }

    if (wishlist.length === 0) {
        return (
            <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-6 bg-dark transition-colors duration-300">
                {/* Background Elements */}
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[100px] animate-float"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-float delay-300"></div>

                <div className="relative z-10 max-w-2xl w-full bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-16 text-center shadow-2xl dark:shadow-none animate-fade-in-up">
                    <div className="w-32 h-32 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse-glow">
                        <Heart className="w-16 h-16 text-pink-500 dark:text-pink-400" />
                    </div>
                    <h2 className="text-4xl font-bold text-light mb-4">Your Wishlist is Empty</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
                        Save items you love for later. <br />
                        Explore our collection and find your favorites!
                    </p>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold px-10 py-4 rounded-full hover:shadow-lg hover:shadow-pink-500/25 hover:scale-105 transition-all duration-300"
                    >
                        <Package className="w-5 h-5" />
                        Explore Products
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen relative overflow-hidden bg-dark transition-colors duration-300">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] animate-float"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] animate-float delay-200"></div>

            <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 animate-fade-in-up">
                    <div>
                        <div className="inline-block mb-3 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm shadow-sm dark:shadow-none">
                            <span className="bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400 text-transparent bg-clip-text font-semibold text-sm tracking-wide uppercase flex items-center gap-2">
                                <Heart className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                                Saved Items
                            </span>
                        </div>
                        <h1 className="text-5xl font-extrabold text-light tracking-tight">
                            My <span className="text-pink-600 dark:text-pink-400">Wishlist</span>
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">
                            You have {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
                        </p>
                    </div>
                </div>

                {/* Wishlist Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {wishlist.map((item, index) => {
                        const product = item.product
                        const category = getCategoryById(product.category)
                        const Icon = category?.icon || Package
                        const gradient = category?.gradient || 'from-slate-700 to-slate-800'

                        return (
                            <div
                                key={item.id}
                                className="group relative bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden hover:border-pink-500/30 dark:hover:border-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/10 animate-fade-in-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Product Image / Icon Placeholder */}
                                <div className={`h-48 bg-gradient-to-br ${gradient} relative flex items-center justify-center overflow-hidden`}>
                                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

                                    <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl">
                                        <Icon className="w-16 h-16 text-white" />
                                    </div>

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => removeFromWishlist(product.id)}
                                        className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-red-500/80 backdrop-blur-md rounded-full text-white transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                                        title="Remove from wishlist"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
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

                                    <Link
                                        to={`/products/${product.id}`}
                                        className="block"
                                    >
                                        <h2 className="text-lg font-bold text-light mb-2 line-clamp-1 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                                            {product.name}
                                        </h2>
                                    </Link>

                                    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm line-clamp-2 leading-relaxed min-h-[2.5rem]">
                                        {product.description}
                                    </p>

                                    <button
                                        onClick={() => {
                                            addToCart(product)
                                            removeFromWishlist(product.id)
                                            toast.success('Moved to cart!')
                                        }}
                                        className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold hover:bg-pink-600 dark:hover:bg-pink-50 hover:scale-[1.02] transition-all shadow-lg shadow-slate-900/10 dark:shadow-white/5 text-sm"
                                    >
                                        <ShoppingBag className="w-4 h-4" /> Move to Cart
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
