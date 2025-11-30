import { useSearchParams, useSubmit } from 'react-router-dom'
import { categories } from '../data/categories'
import { Filter, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function FilterSidebar({ className = '' }) {
    const [searchParams] = useSearchParams()
    const submit = useSubmit()
    const [priceRange, setPriceRange] = useState({
        min: searchParams.get('minPrice') || '',
        max: searchParams.get('maxPrice') || ''
    })

    // Sync local state with URL params
    useEffect(() => {
        setPriceRange({
            min: searchParams.get('minPrice') || '',
            max: searchParams.get('maxPrice') || ''
        })
    }, [searchParams])

    const handleFilterChange = (key, value) => {
        const newParams = new URLSearchParams(searchParams)

        if (value === null || value === '') {
            newParams.delete(key)
        } else {
            newParams.set(key, value)
        }

        // Reset page to 1 when filtering (if we had pagination)
        // newParams.set('page', '1')

        submit(newParams)
    }

    const handlePriceSubmit = (e) => {
        e.preventDefault()
        const newParams = new URLSearchParams(searchParams)
        if (priceRange.min) newParams.set('minPrice', priceRange.min)
        else newParams.delete('minPrice')

        if (priceRange.max) newParams.set('maxPrice', priceRange.max)
        else newParams.delete('maxPrice')

        submit(newParams)
    }

    const clearFilters = () => {
        submit({})
        setPriceRange({ min: '', max: '' })
    }

    const currentCategory = searchParams.get('category')
    const currentSort = searchParams.get('sort') || 'newest'

    return (
        <div className={`bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-6 h-fit shadow-sm dark:shadow-none ${className}`}>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-light flex items-center gap-2">
                    <Filter className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                    Filters
                </h3>
                {(currentCategory || priceRange.min || priceRange.max || currentSort !== 'newest') && (
                    <button
                        onClick={clearFilters}
                        className="text-xs text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 flex items-center gap-1"
                    >
                        <X className="w-3 h-3" /> Clear
                    </button>
                )}
            </div>

            {/* Sort By */}
            <div className="mb-8">
                <h4 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3 uppercase tracking-wider">Sort By</h4>
                <select
                    value={currentSort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-slate-900 dark:text-slate-300 focus:outline-none focus:border-cyan-500/50 transition-colors"
                >
                    <option value="newest">Newest Arrivals</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="name_asc">Name: A to Z</option>
                </select>
            </div>

            {/* Categories */}
            <div className="mb-8">
                <h4 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3 uppercase tracking-wider">Categories</h4>
                <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center">
                            <input
                                type="radio"
                                name="category"
                                checked={!currentCategory}
                                onChange={() => handleFilterChange('category', null)}
                                className="peer appearance-none w-5 h-5 border-2 border-slate-400 dark:border-slate-600 rounded-full checked:border-cyan-500 dark:checked:border-cyan-400 checked:bg-cyan-500/20 dark:checked:bg-cyan-400/20 transition-all"
                            />
                            <div className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400 opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                        </div>
                        <span className={`text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors ${!currentCategory ? 'text-slate-900 dark:text-white font-medium' : 'text-slate-600 dark:text-slate-400'}`}>
                            All Categories
                        </span>
                    </label>

                    {categories.map(cat => (
                        <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center">
                                <input
                                    type="radio"
                                    name="category"
                                    value={cat.id}
                                    checked={currentCategory === cat.id}
                                    onChange={() => handleFilterChange('category', cat.id)}
                                    className="peer appearance-none w-5 h-5 border-2 border-slate-400 dark:border-slate-600 rounded-full checked:border-cyan-500 dark:checked:border-cyan-400 checked:bg-cyan-500/20 dark:checked:bg-cyan-400/20 transition-all"
                                />
                                <div className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400 opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                            </div>
                            <span className={`text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors ${currentCategory === cat.id ? 'text-slate-900 dark:text-white font-medium' : 'text-slate-600 dark:text-slate-400'}`}>
                                {cat.name}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div>
                <h4 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3 uppercase tracking-wider">Price Range</h4>
                <form onSubmit={handlePriceSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-slate-500 mb-1 block">Min</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={priceRange.min}
                                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                                className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500/50"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-slate-500 mb-1 block">Max</label>
                            <input
                                type="number"
                                placeholder="1000+"
                                value={priceRange.max}
                                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                                className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500/50"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-900 dark:text-white text-sm font-medium py-2 rounded-xl transition-colors"
                    >
                        Apply Price
                    </button>
                </form>
            </div>
        </div>
    )
}
