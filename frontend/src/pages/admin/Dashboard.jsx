import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts'
import {
    DollarSign,
    ShoppingBag,
    MessageSquare,
    Heart,
    ArrowUpRight,
    ArrowDownRight,
    Star
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { setDocumentTitle } from '../../utils/meta'
import { supabase } from '../../lib/supabase'
import { formatDistanceToNow } from 'date-fns'

// Mock Data for Charts (keep for now until we have enough order history)
const salesData = [
    { name: 'Jan', sales: 4000, orders: 240 },
    { name: 'Feb', sales: 3000, orders: 139 },
    { name: 'Mar', sales: 2000, orders: 980 },
    { name: 'Apr', sales: 2780, orders: 390 },
    { name: 'May', sales: 1890, orders: 480 },
    { name: 'Jun', sales: 2390, orders: 380 },
    { name: 'Jul', sales: 3490, orders: 430 },
]

export default function Dashboard() {
    const [loading, setLoading] = useState(true)
    const [stats, setStats] = useState({
        revenue: 0,
        orders: 0,
        reviews: 0,
        wishlist: 0
    })
    const [recentReviews, setRecentReviews] = useState([])

    useEffect(() => {
        setDocumentTitle('Admin Dashboard')
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setLoading(true)

            // 1. Fetch Counts
            const { count: ordersCount } = await supabase
                .from('orders')
                .select('*', { count: 'exact', head: true })

            const { count: reviewsCount } = await supabase
                .from('reviews')
                .select('*', { count: 'exact', head: true })

            const { count: wishlistCount } = await supabase
                .from('wishlist')
                .select('*', { count: 'exact', head: true })

            // 2. Calculate Revenue (Sum of total_amount in orders)
            const { data: ordersData } = await supabase
                .from('orders')
                .select('total_amount')

            const totalRevenue = ordersData?.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0) || 0

            setStats({
                revenue: totalRevenue,
                orders: ordersCount || 0,
                reviews: reviewsCount || 0,
                wishlist: wishlistCount || 0
            })

            // 3. Fetch Recent Reviews
            const { data: reviews } = await supabase
                .from('reviews')
                .select(`
                    *,
                    profile:profiles(full_name, avatar_url),
                    product:products(name)
                `)
                .order('created_at', { ascending: false })
                .limit(5)

            setRecentReviews(reviews || [])

        } catch (error) {
            console.error('Error fetching dashboard data:', error)
        } finally {
            setLoading(false)
        }
    }

    const statCards = [
        {
            title: 'Total Revenue',
            value: `$${stats.revenue.toLocaleString()}`,
            change: '+12.5%', // Placeholder for now
            trend: 'up',
            icon: DollarSign,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20'
        },
        {
            title: 'Total Orders',
            value: stats.orders.toLocaleString(),
            change: '+8.2%', // Placeholder
            trend: 'up',
            icon: ShoppingBag,
            color: 'text-blue-400',
            bg: 'bg-blue-500/10',
            border: 'border-blue-500/20'
        },
        {
            title: 'Total Reviews',
            value: stats.reviews.toLocaleString(),
            change: '+24%', // Placeholder
            trend: 'up',
            icon: MessageSquare,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
            border: 'border-purple-500/20'
        },
        {
            title: 'Wishlist Items',
            value: stats.wishlist.toLocaleString(),
            change: '+4.1%', // Placeholder
            trend: 'up',
            icon: Heart,
            color: 'text-pink-400',
            bg: 'bg-pink-500/10',
            border: 'border-pink-500/20'
        }
    ]

    if (loading) {
        return <div className="text-white p-8">Loading dashboard data...</div>
    }

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-light mb-2">Dashboard Overview</h1>
                <p className="text-slate-600 dark:text-slate-400">Welcome back! Here's what's happening with your store today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-6 hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 hover:-translate-y-1 shadow-sm dark:shadow-none"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg} ${stat.border} border`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === 'up' ? 'text-emerald-500 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                                {stat.change}
                                {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                            </div>
                        </div>
                        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{stat.title}</h3>
                        <p className="text-2xl font-bold text-light">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Charts Section (Span 2 columns) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Revenue Chart */}
                    <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-sm dark:shadow-none">
                        <h3 className="text-xl font-bold text-light mb-6">Revenue Overview</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={salesData}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" vertical={false} opacity={0.3} />
                                    <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                                    <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--color-dark)', borderColor: 'var(--color-grey)', borderRadius: '12px', color: 'var(--color-light)' }}
                                        itemStyle={{ color: 'var(--color-light)' }}
                                    />
                                    <Area type="monotone" dataKey="sales" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Orders Chart */}
                    <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-sm dark:shadow-none">
                        <h3 className="text-xl font-bold text-light mb-6">Orders Analysis</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={salesData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" vertical={false} opacity={0.3} />
                                    <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                                    <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#94a3b8', opacity: 0.1 }}
                                        contentStyle={{ backgroundColor: 'var(--color-dark)', borderColor: 'var(--color-grey)', borderRadius: '12px', color: 'var(--color-light)' }}
                                        itemStyle={{ color: 'var(--color-light)' }}
                                    />
                                    <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Recent Reviews Section (Span 1 column) */}
                <div className="lg:col-span-1">
                    <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-6 h-full shadow-sm dark:shadow-none">
                        <h3 className="text-xl font-bold text-light mb-6">Recent Reviews</h3>
                        <div className="space-y-6">
                            {recentReviews.length === 0 ? (
                                <p className="text-slate-500 dark:text-slate-400">No reviews yet.</p>
                            ) : (
                                recentReviews.map((review) => (
                                    <div key={review.id} className="border-b border-slate-200 dark:border-white/5 pb-4 last:border-0 last:pb-0">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                                                    {review.profile?.avatar_url ? (
                                                        <img src={review.profile.avatar_url} alt={review.profile.full_name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <span className="text-xs text-slate-600 dark:text-white">{review.profile?.full_name?.[0] || 'U'}</span>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-light">{review.profile?.full_name || 'Anonymous'}</p>
                                                    <p className="text-xs text-slate-500">{formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-0.5">
                                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                                <span className="text-sm font-bold text-light ml-1">{review.rating}</span>
                                            </div>
                                        </div>
                                        <p className="text-xs text-cyan-600 dark:text-cyan-400 mb-1 font-medium">{review.product?.name}</p>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{review.comment}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
