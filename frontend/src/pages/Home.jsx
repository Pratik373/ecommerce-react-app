import { useEffect } from 'react'
import { setDocumentTitle, routeMeta } from '../utils/meta'
import { Link } from 'react-router-dom'
import { Package, Eye, PlusCircle, ShoppingBag, ArrowRight, Star, Zap } from 'lucide-react'

function Home() {
  useEffect(() => {
    setDocumentTitle(routeMeta.home.title)
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden bg-dark transition-colors duration-300">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] animate-float delay-300"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-24 animate-fade-in-up">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm shadow-sm dark:shadow-none">
            <span className="bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 text-transparent bg-clip-text font-semibold text-sm tracking-wide uppercase">
              The Future of E-Commerce
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold text-light mb-6 tracking-tight leading-tight">
            Welcome to <br />
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-600 text-transparent bg-clip-text animate-pulse-glow inline-block">
              ProductHub
            </span>
          </h1>

          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Your complete e-commerce solution. Manage inventory, browse collections,
            and experience seamless shopping with our next-gen platform.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="group relative px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Shopping <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <Link
              to="/categories"
              className="px-8 py-3.5 bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full font-semibold text-slate-700 dark:text-white hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300 backdrop-blur-sm shadow-sm dark:shadow-none"
            >
              Browse Categories
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Shop Categories */}
          <div className="group relative p-1 rounded-3xl bg-gradient-to-br from-white/40 to-white/20 dark:from-white/10 dark:to-white/5 hover:from-cyan-500/50 hover:to-blue-500/50 transition-all duration-500 animate-fade-in-up delay-100 shadow-xl dark:shadow-none">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative h-full bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl rounded-[22px] p-8 border border-slate-200 dark:border-white/10 group-hover:border-transparent transition-colors overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                <ShoppingBag className="w-32 h-32 text-cyan-500" />
              </div>

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <ShoppingBag className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
              </div>

              <h2 className="text-2xl font-bold text-light mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                Shop Categories
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Explore our curated collection across 6 premium categories. Find exactly what you need.
              </p>

              <Link
                to="/categories"
                className="inline-flex items-center text-cyan-600 dark:text-cyan-400 font-semibold group-hover:translate-x-2 transition-transform"
              >
                Browse Now <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          {/* View Products */}
          <div className="group relative p-1 rounded-3xl bg-gradient-to-br from-white/40 to-white/20 dark:from-white/10 dark:to-white/5 hover:from-purple-500/50 hover:to-pink-500/50 transition-all duration-500 animate-fade-in-up delay-200 shadow-xl dark:shadow-none">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative h-full bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl rounded-[22px] p-8 border border-slate-200 dark:border-white/10 group-hover:border-transparent transition-colors overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                <Eye className="w-32 h-32 text-purple-500" />
              </div>

              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-7 h-7 text-purple-600 dark:text-purple-400" />
              </div>

              <h2 className="text-2xl font-bold text-light mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                View Products
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Discover our extensive catalog with detailed insights and high-quality imagery.
              </p>

              <Link
                to="/products"
                className="inline-flex items-center text-purple-600 dark:text-purple-400 font-semibold group-hover:translate-x-2 transition-transform"
              >
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          {/* Manage Inventory */}
          <div className="group relative p-1 rounded-3xl bg-gradient-to-br from-white/40 to-white/20 dark:from-white/10 dark:to-white/5 hover:from-emerald-500/50 hover:to-teal-500/50 transition-all duration-500 animate-fade-in-up delay-300 shadow-xl dark:shadow-none">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative h-full bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl rounded-[22px] p-8 border border-slate-200 dark:border-white/10 group-hover:border-transparent transition-colors overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                <PlusCircle className="w-32 h-32 text-emerald-500" />
              </div>

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <PlusCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>

              <h2 className="text-2xl font-bold text-light mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                Manage Inventory
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Full control over your stock. Add, edit, and organize products with our intuitive dashboard.
              </p>

              <Link
                to="/products/new"
                className="inline-flex items-center text-emerald-600 dark:text-emerald-400 font-semibold group-hover:translate-x-2 transition-transform"
              >
                Add Product <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
