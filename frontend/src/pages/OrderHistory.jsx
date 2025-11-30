import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useOrders } from '../contexts/OrderContext'
import { Package, ChevronDown, ChevronUp, Calendar, DollarSign, MapPin } from 'lucide-react'
import { setDocumentTitle } from '../utils/meta'
import { format } from 'date-fns'

export default function OrderHistory() {
    const { orders, loading } = useOrders()
    const [expandedOrders, setExpandedOrders] = useState(new Set())

    useEffect(() => {
        setDocumentTitle('My Orders')
    }, [])

    const toggleOrder = (orderId) => {
        setExpandedOrders(prev => {
            const newSet = new Set(prev)
            if (newSet.has(orderId)) {
                newSet.delete(orderId)
            } else {
                newSet.add(orderId)
            }
            return newSet
        })
    }

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20',
            processing: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
            shipped: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
            delivered: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
            cancelled: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20'
        }
        return colors[status] || colors.pending
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark transition-colors duration-300">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400">Loading your orders...</p>
                </div>
            </div>
        )
    }

    if (orders.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-dark transition-colors duration-300">
                <div className="max-w-2xl w-full bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-16 text-center shadow-2xl dark:shadow-none">
                    <div className="w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Package className="w-16 h-16 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <h2 className="text-4xl font-bold text-light mb-4">No Orders Yet</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
                        Start shopping to see your orders here!
                    </p>
                    <Link
                        to="/products"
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
        <div className="min-h-screen bg-dark transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="mb-12">
                    <h1 className="text-4xl font-bold text-light mb-2">My Orders</h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        You have {orders.length} {orders.length === 1 ? 'order' : 'orders'}
                    </p>
                </div>

                <div className="space-y-6">
                    {orders.map((order, index) => (
                        <div
                            key={order.id}
                            className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm dark:shadow-none animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Order Header */}
                            <div className="p-6">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                                            <Package className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Order ID</p>
                                            <p className="font-mono font-semibold text-light">{order.id.slice(0, 8)}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 text-right">Order Date</p>
                                            <p className="font-semibold text-light flex items-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                {format(new Date(order.created_at), 'MMM dd, yyyy')}
                                            </p>
                                        </div>

                                        <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                    <div className="flex items-start gap-2">
                                        <MapPin className="w-5 h-5 text-slate-500 dark:text-slate-400 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Shipping Address</p>
                                            <p className="text-sm text-slate-700 dark:text-slate-300">{order.shipping_address}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2">
                                        <DollarSign className="w-5 h-5 text-slate-500 dark:text-slate-400 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Total Amount</p>
                                            <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                                                ${order.total_amount.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => toggleOrder(order.id)}
                                    className="w-full flex items-center justify-center gap-2 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-semibold py-2 rounded-lg hover:bg-cyan-50 dark:hover:bg-cyan-500/10 transition-all"
                                >
                                    {expandedOrders.has(order.id) ? (
                                        <>
                                            <ChevronUp className="w-5 h-5" />
                                            Hide Items
                                        </>
                                    ) : (
                                        <>
                                            <ChevronDown className="w-5 h-5" />
                                            View Items ({order.order_items?.length || 0})
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Order Items (Expandable) */}
                            {expandedOrders.has(order.id) && order.order_items && (
                                <div className="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-6">
                                    <h3 className="font-semibold text-light mb-4">Order Items</h3>
                                    <div className="space-y-4">
                                        {order.order_items.map(item => (
                                            <div key={item.id} className="flex items-center gap-4 p-4 bg-white dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10">
                                                <div className="flex-1">
                                                    <Link
                                                        to={`/products/${item.product_id}`}
                                                        className="font-semibold text-light hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                                                    >
                                                        {item.product?.name || 'Product'}
                                                    </Link>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                                        Quantity: {item.quantity} × ${item.price_at_purchase.toFixed(2)}
                                                    </p>
                                                </div>
                                                <p className="font-bold text-light">
                                                    ${(item.quantity * item.price_at_purchase).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
