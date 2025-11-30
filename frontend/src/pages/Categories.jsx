import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { setDocumentTitle } from '../utils/meta'
import { categories } from '../data/categories'
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react'

function Categories() {
  useEffect(() => {
    setDocumentTitle('Shop by Category')
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-float"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[120px] animate-float delay-300"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">


          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Shop by <span className="text-teal-400">Category</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Discover amazing products across our carefully curated categories.
            Find exactly what you're looking for with ease.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon

            // Dynamic colors based on index for variety
            const colors = [
              'from-pink-500 to-rose-500',
              'from-purple-500 to-indigo-500',
              'from-cyan-500 to-blue-500',
              'from-emerald-500 to-teal-500',
              'from-orange-500 to-amber-500',
              'from-violet-500 to-fuchsia-500'
            ]
            const gradient = colors[index % colors.length]

            return (
              <Link
                key={category.id}
                to={`/categories/${category.id}`}
                className="group relative block h-full animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Container */}
                <div className="relative h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-purple-500/20">

                  {/* Top Gradient Banner */}
                  <div className={`h-32 bg-gradient-to-r ${gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                    <div className="absolute top-4 right-4 opacity-50">
                      <Sparkles className="w-6 h-6 text-white animate-pulse" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 relative">
                    {/* Floating Icon */}
                    <div className="absolute -top-12 left-8">
                      <div className="w-20 h-20 rounded-2xl bg-slate-900 border-4 border-slate-800 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 group-hover:border-white/20">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    <div className="mt-10">
                      <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                        {category.name}
                      </h2>

                      <p className="text-slate-300 mb-6 text-sm leading-relaxed line-clamp-2">
                        {category.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-white/5 pt-4">
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                          Explore
                        </span>
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                          <ArrowRight className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 relative rounded-3xl overflow-hidden animate-fade-in-up delay-300">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-purple-900/40 backdrop-blur-md"></div>
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px]"></div>

          <div className="relative z-10 p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Can't find what you're looking for?
            </h3>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              Explore our complete catalog featuring all products, new arrivals, and exclusive deals.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-8 py-4 rounded-full hover:bg-teal-50 hover:scale-105 transition-all shadow-lg shadow-white/10"
            >
              <ShoppingBag className="w-5 h-5" />
              View All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories
