import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import { useCart } from './contexts/CartContext'
import { WishlistProvider } from './contexts/WishlistContext'
import { OrderProvider } from './contexts/OrderContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { ShoppingCart, Heart, User, Package } from 'lucide-react'

function App() {
  const { user, signOut } = useAuth()
  const { getCartCount } = useCart()
  const navigate = useNavigate()
  const cartCount = getCartCount()
  const isAdmin =
    user?.app_metadata?.is_admin === true || user?.user_metadata?.is_admin === true

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <ThemeProvider>
      <WishlistProvider>
        <OrderProvider>
          <div className="min-h-screen bg-dark">
            {/* Modern Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                  {/* Logo & Main Nav */}
                  <div className="flex items-center space-x-8">
                    <Link to="/" className="flex items-center gap-2 group">
                      <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                        <ShoppingCart className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 text-transparent bg-clip-text">
                        ProductHub
                      </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-1">
                      <NavLink
                        to="/"
                        className={({ isActive }) =>
                          `px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                            ? 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`
                        }
                      >
                        Home
                      </NavLink>
                      <NavLink
                        to="/categories"
                        className={({ isActive }) =>
                          `px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                            ? 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`
                        }
                      >
                        Categories
                      </NavLink>
                      <NavLink
                        to="/products"
                        className={({ isActive }) =>
                          `px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                            ? 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`
                        }
                      >
                        Products
                      </NavLink>
                      {isAdmin && (
                        <>
                          <NavLink
                            to="/admin/dashboard"
                            className={({ isActive }) =>
                              `px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                                ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                              }`
                            }
                          >
                            Dashboard
                          </NavLink>
                          <NavLink
                            to="/products/new"
                            className="ml-2 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 transition-all"
                          >
                            + Add Product
                          </NavLink>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Side - Icons & User */}
                  {user && (
                    <div className="flex items-center space-x-2">
                      <NavLink
                        to="/wishlist"
                        className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-500/10 rounded-lg transition-all"
                        title="Wishlist"
                      >
                        <Heart className="w-5 h-5" />
                      </NavLink>

                      <NavLink
                        to="/orders"
                        className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-all"
                        title="My Orders"
                      >
                        <Package className="w-5 h-5" />
                      </NavLink>

                      <NavLink
                        to="/cart"
                        className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 rounded-lg transition-all"
                        title="Cart"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        {cartCount > 0 && (
                          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                            {cartCount}
                          </span>
                        )}
                      </NavLink>

                      <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-2"></div>

                      <NavLink
                        to="/profile"
                        className="p-2 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 rounded-lg transition-all"
                        title="Profile"
                      >
                        <User className="w-5 h-5" />
                      </NavLink>

                      <button
                        onClick={handleLogout}
                        className="px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </nav>

            {/* Routes */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Outlet />
            </main>
          </div>
        </OrderProvider>
      </WishlistProvider>
    </ThemeProvider >
  )
}

export default App
