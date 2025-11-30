import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const OrderContext = createContext()

export const useOrders = () => {
    const context = useContext(OrderContext)
    if (!context) {
        throw new Error('useOrders must be used within OrderProvider')
    }
    return context
}

export const OrderProvider = ({ children }) => {
    const { user } = useAuth()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(false)

    // Fetch user's orders
    const fetchUserOrders = async () => {
        if (!user) {
            setOrders([])
            return
        }

        setLoading(true)
        try {
            const { data, error } = await supabase
                .from('orders')
                .select(`
          *,
          order_items (
            *,
            product:products (*)
          )
        `)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })

            if (error) throw error
            setOrders(data || [])
        } catch (error) {
            console.error('Error fetching orders:', error)
            setOrders([])
        } finally {
            setLoading(false)
        }
    }

    // Create new order
    const createOrder = async (cartItems, shippingAddress) => {
        if (!user) throw new Error('User must be authenticated')
        if (!cartItems || cartItems.length === 0) throw new Error('Cart is empty')

        try {
            // Calculate total
            const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

            // Create order
            const { data: order, error: orderError } = await supabase
                .from('orders')
                .insert({
                    user_id: user.id,
                    total_amount: totalAmount * 1.1, // Including 10% tax
                    shipping_address: shippingAddress,
                    status: 'pending',
                    payment_status: 'paid' // Assuming payment is handled
                })
                .select()
                .single()

            if (orderError) throw orderError

            // Create order items
            const orderItems = cartItems.map(item => ({
                order_id: order.id,
                product_id: item.id,
                quantity: item.quantity,
                price_at_purchase: item.price
            }))

            const { error: itemsError } = await supabase
                .from('order_items')
                .insert(orderItems)

            if (itemsError) throw itemsError

            // Refresh orders
            await fetchUserOrders()

            return order
        } catch (error) {
            console.error('Error creating order:', error)
            throw error
        }
    }

    // Get order details by ID
    const getOrderDetails = async (orderId) => {
        try {
            const { data, error } = await supabase
                .from('orders')
                .select(`
          *,
          order_items (
            *,
            product:products (*)
          )
        `)
                .eq('id', orderId)
                .single()

            if (error) throw error
            return data
        } catch (error) {
            console.error('Error fetching order details:', error)
            throw error
        }
    }

    // Admin: Fetch all orders
    const fetchAllOrders = async () => {
        setLoading(true)
        try {
            const { data, error } = await supabase
                .from('orders')
                .select(`
          *,
          profile:profiles!orders_user_id_fkey (
            full_name,
            email:id
          ),
          order_items (
            *,
            product:products (*)
          )
        `)
                .order('created_at', { ascending: false })

            if (error) throw error
            return data || []
        } catch (error) {
            console.error('Error fetching all orders:', error)
            return []
        } finally {
            setLoading(false)
        }
    }

    // Admin: Update order status
    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const { error } = await supabase
                .from('orders')
                .update({ status: newStatus })
                .eq('id', orderId)

            if (error) throw error

            // Refresh orders
            await fetchUserOrders()
        } catch (error) {
            console.error('Error updating order status:', error)
            throw error
        }
    }

    // Fetch orders when user changes
    useEffect(() => {
        if (user) {
            fetchUserOrders()
        } else {
            setOrders([])
        }
    }, [user])

    const value = {
        orders,
        loading,
        createOrder,
        getOrderDetails,
        fetchUserOrders,
        fetchAllOrders,
        updateOrderStatus
    }

    return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}
