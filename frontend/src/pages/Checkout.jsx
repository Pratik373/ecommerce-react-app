import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useOrders } from '../contexts/OrderContext'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { Package, MapPin, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react'
import { setDocumentTitle } from '../utils/meta'

export default function Checkout() {
    const navigate = useNavigate()
    const { cart, getCartTotal, clearCart } = useCart()
    const { createOrder } = useOrders()
    const { user } = useAuth()

    const [loading, setLoading] = useState(false)
    const [orderPlaced, setOrderPlaced] = useState(false)
    const [orderId, setOrderId] = useState(null)
    const [shippingAddress, setShippingAddress] = useState({
        fullName: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        phone: ''
    })

    useEffect(() => {
        setDocumentTitle('Checkout')

        // Redirect if cart is empty
        if (cart.length === 0 && !orderPlaced) {
            navigate('/cart')
        }

        // Fetch user profile to pre-fill address
        if (user) {
            fetchUserProfile()
        }
    }, [cart, user])

    const fetchUserProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('full_name, address, phone')
                .eq('id', user.id)
                .single()

            if (error) throw error
            if (data) {
                setShippingAddress(prev => ({
                    ...prev,
                    fullName: data.full_name || '',
                    address: data.address || '',
                    phone: data.phone || ''
                }))
            }
        } catch (error) {
            console.error('Error fetching profile:', error)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setShippingAddress(prev => ({ ...prev, [name]: value }))
    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            // Format shipping address
            const formattedAddress = `${shippingAddress.fullName}, ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zipCode}, Phone: ${shippingAddress.phone}`

            // Create order
            const order = await createOrder(cart, formattedAddress)

            // Clear cart
            clearCart()

            // Show success
            setOrderId(order.id)
            setOrderPlaced(true)
        } catch (error) {
            console.error('Error placing order:', error)
            alert('Failed to place order. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const subtotal = getCartTotal()
    const tax = subtotal * 0.1
    const total = subtotal + tax

    if (orderPlaced) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-dark transition-colors duration-300">
                <div className="max-w-2xl w-full bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-12 text-center shadow-2xl dark:shadow-none animate-fade-in-up">
                    <div className="w-24 h-24 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                        <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                    </div>
                    <h2 className="text-4xl font-bold text-light mb-4">Order Placed Successfully!</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-2 text-lg">
                        Thank you for your order!
                    </p>
                    <p className="text-slate-500 dark:text-slate-500 mb-8 text-sm">
                        Order ID: <span className="font-mono font-semibold">{orderId?.slice(0, 8)}</span>
                    </p>
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => navigate('/orders')}
                            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 transition-all"
                        >
                            View My Orders
                        </button>
                        <button
                            onClick={() => navigate('/products')}
                            className="bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white font-bold px-8 py-3 rounded-xl hover:bg-slate-300 dark:hover:bg-white/20 transition-all"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-dark transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <button
                    onClick={() => navigate('/cart')}
                    className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Back to Cart
                </button>

                <h1 className="text-4xl font-bold text-light mb-12">Checkout</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Shipping Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handlePlaceOrder} className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-sm dark:shadow-none">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-light">Shipping Information</h2>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={shippingAddress.fullName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Street Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={shippingAddress.address}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                                        placeholder="123 Main St, Apt 4B"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={shippingAddress.city}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                                            placeholder="New York"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={shippingAddress.state}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                                            placeholder="NY"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">ZIP Code</label>
                                        <input
                                            type="text"
                                            name="zipCode"
                                            value={shippingAddress.zipCode}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                                            placeholder="10001"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={shippingAddress.phone}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-8 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Placing Order...' : 'Place Order'}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-8 shadow-sm dark:shadow-none sticky top-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
                                    <Package className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-light">Order Summary</h2>
                            </div>

                            <div className="space-y-4 mb-6">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between text-sm">
                                        <span className="text-slate-600 dark:text-slate-400">
                                            {item.name} x {item.quantity}
                                        </span>
                                        <span className="font-semibold text-light">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-slate-200 dark:border-white/10 pt-4 space-y-3">
                                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-light">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                    <span>Shipping</span>
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">Free</span>
                                </div>
                                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                                    <span>Tax (10%)</span>
                                    <span className="font-semibold text-light">${tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-slate-200 dark:border-white/10 pt-3 flex justify-between items-end">
                                    <span className="text-lg font-medium text-slate-600 dark:text-slate-300">Total</span>
                                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500">
                                        ${total.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
