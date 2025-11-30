import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { setDocumentTitle } from '../utils/meta'
import { useCart } from '../contexts/CartContext'
import { getCategoryById } from '../data/categories'
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  CreditCard,
  Package,
  Sparkles,
  ArrowRight
} from 'lucide-react'

function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

  useEffect(() => {
    setDocumentTitle('Shopping Cart')
  }, [])

  const handleCheckout = () => {
    alert('Payment gateway integration coming soon! 💳')
  }

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart()
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-6 bg-dark transition-colors duration-300">
        {/* Background Elements */}
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-float delay-300"></div>

        <div className="relative z-10 max-w-2xl w-full bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-16 text-center shadow-2xl dark:shadow-none animate-fade-in-up">
          <div className="w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse-glow">
            <ShoppingCart className="w-16 h-16 text-cyan-600 dark:text-cyan-400" />
          </div>
          <h2 className="text-4xl font-bold text-light mb-4">Your Cart is Empty</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
            Looks like you haven't added anything yet. <br />
            Explore our collection and find something you love!
          </p>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-10 py-4 rounded-full hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 transition-all duration-300"
          >
            <Package className="w-5 h-5" />
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-dark transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] animate-float"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] animate-float delay-200"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 animate-fade-in-up">
          <div>
            <div className="inline-block mb-3 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm shadow-sm dark:shadow-none">
              <span className="bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 text-transparent bg-clip-text font-semibold text-sm tracking-wide uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                Review Your Order
              </span>
            </div>
            <h1 className="text-5xl font-extrabold text-light tracking-tight">
              Shopping <span className="text-cyan-600 dark:text-cyan-400">Cart</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">
              You have {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          <button
            onClick={handleClearCart}
            className="mt-4 md:mt-0 flex items-center gap-2 text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-semibold px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
          >
            <Trash2 className="w-5 h-5" />
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => {
              const category = getCategoryById(item.category)
              const Icon = category?.icon || Package

              return (
                <div
                  key={item.id}
                  className="group bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-cyan-500/30 dark:hover:border-white/20 rounded-3xl p-6 shadow-lg dark:shadow-none transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-6 items-center">
                    {/* Product Icon */}
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${category?.gradient || 'from-slate-700 to-slate-800'} flex items-center justify-center flex-shrink-0 shadow-inner`}>
                      <Icon className="w-10 h-10 text-white drop-shadow-md" />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link
                            to={`/products/${item.id}`}
                            className="text-xl font-bold text-light hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 mt-2">
                            {item.category}
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 p-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
                          title="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-end justify-between mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-900 dark:text-white transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-bold text-light">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-900 dark:text-white transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                            ${item.price.toFixed(2)} / unit
                          </p>
                          <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-xl dark:shadow-none sticky top-8 animate-fade-in-up delay-300">
              <h2 className="text-2xl font-bold text-light mb-8 flex items-center gap-2">
                Order Summary
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-semibold text-light">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">Free</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Tax (Estimated)</span>
                  <span className="font-semibold text-light">${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>

                <div className="border-t border-slate-200 dark:border-white/10 pt-6 mt-6">
                  <div className="flex justify-between items-end">
                    <span className="text-lg font-medium text-slate-600 dark:text-slate-300">Total</span>
                    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500">
                      ${(getCartTotal() * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <Link
                to="/products"
                className="flex items-center justify-center gap-2 text-slate-400 hover:text-white font-medium transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Continue Shopping
              </Link>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-3 gap-4 opacity-50">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider">Secure</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Package className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider">Fast</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider">Easy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
