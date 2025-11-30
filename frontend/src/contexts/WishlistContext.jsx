import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const WishlistContext = createContext()

export function useWishlist() {
    return useContext(WishlistContext)
}

export function WishlistProvider({ children }) {
    const [wishlist, setWishlist] = useState([])
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()

    // Fetch wishlist on mount or when user changes
    useEffect(() => {
        if (user) {
            fetchWishlist()
        } else {
            setWishlist([])
            setLoading(false)
        }
    }, [user])

    const fetchWishlist = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('wishlist')
                .select('*, product:products(*)')
                .order('created_at', { ascending: false })

            if (error) throw error
            setWishlist(data || [])
        } catch (error) {
            console.error('Error fetching wishlist:', error)
        } finally {
            setLoading(false)
        }
    }

    const addToWishlist = async (product) => {
        if (!user) {
            alert('Please login to add items to wishlist')
            return
        }

        try {
            // Optimistic update
            const tempId = Date.now()
            const newItem = {
                id: tempId,
                product_id: product.id,
                user_id: user.id,
                product: product
            }
            setWishlist(prev => [newItem, ...prev])

            const { data, error } = await supabase
                .from('wishlist')
                .insert([{ user_id: user.id, product_id: product.id }])
                .select('*, product:products(*)')
                .single()

            if (error) {
                // Revert on error
                setWishlist(prev => prev.filter(item => item.id !== tempId))
                throw error
            }

            // Replace temp item with real one
            setWishlist(prev => prev.map(item => item.id === tempId ? data : item))
        } catch (error) {
            console.error('Error adding to wishlist:', error)
            alert('Failed to add to wishlist')
        }
    }

    const removeFromWishlist = async (productId) => {
        if (!user) return

        try {
            // Optimistic update
            const previousWishlist = [...wishlist]
            setWishlist(prev => prev.filter(item => item.product_id !== productId))

            const { error } = await supabase
                .from('wishlist')
                .delete()
                .eq('user_id', user.id)
                .eq('product_id', productId)

            if (error) {
                // Revert on error
                setWishlist(previousWishlist)
                throw error
            }
        } catch (error) {
            console.error('Error removing from wishlist:', error)
            alert('Failed to remove from wishlist')
        }
    }

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.product_id === productId)
    }

    const value = {
        wishlist,
        loading,
        addToWishlist,
        removeFromWishlist,
        isInWishlist
    }

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    )
}
