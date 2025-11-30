import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import { useToast } from './ToastContext'

const CartContext = createContext({})

export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const { user } = useAuth()
  const toast = useToast()
  const [syncing, setSyncing] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart')
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart)
        if (Array.isArray(parsedCart)) {
          setCart(parsedCart)
        }
      }
    } catch (error) {
      console.error('Failed to parse cart from localStorage:', error)
      localStorage.removeItem('cart')
    }
  }, [])

  // Sync cart with database when user logs in
  useEffect(() => {
    if (user && !syncing) {
      syncCartWithDatabase()
    }
  }, [user])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))

    // Also save to database if user is logged in
    if (user && cart.length > 0) {
      saveCartToDatabase()
    }
  }, [cart, user])

  const syncCartWithDatabase = async () => {
    setSyncing(true)
    try {
      // Fetch cart from database
      const { data: dbCart, error } = await supabase
        .from('cart_items')
        .select(`
          *,
          product:products(*)
        `)
        .eq('user_id', user.id)

      if (error) throw error

      // Merge localStorage cart with database cart
      const localCart = [...cart]
      const mergedCart = [...dbCart.map(item => ({
        ...item.product,
        quantity: item.quantity
      }))]

      // Add items from localStorage that aren't in database
      for (const localItem of localCart) {
        const existsInDb = mergedCart.find(item => item.id === localItem.id)
        if (!existsInDb) {
          mergedCart.push(localItem)
          // Add to database
          await supabase.from('cart_items').insert({
            user_id: user.id,
            product_id: localItem.id,
            quantity: localItem.quantity
          })
        }
      }

      setCart(mergedCart)
    } catch (error) {
      console.error('Error syncing cart:', error)
    } finally {
      setSyncing(false)
    }
  }

  const saveCartToDatabase = async () => {
    if (!user) return

    try {
      // Delete all existing cart items for this user
      await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', user.id)

      // Insert current cart items
      if (cart.length > 0) {
        const cartItems = cart.map(item => ({
          user_id: user.id,
          product_id: item.id,
          quantity: item.quantity
        }))

        await supabase.from('cart_items').insert(cartItems)
      }
    } catch (error) {
      console.error('Error saving cart to database:', error)
    }
  }

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)

      if (existingItem) {
        toast.success(`Updated ${product.name} quantity in cart`)
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        toast.success(`Added ${product.name} to cart`)
        return [...prevCart, { ...product, quantity }]
      }
    })
  }

  const removeFromCart = (productId) => {
    const item = cart.find(item => item.id === productId)
    if (item) {
      toast.info(`Removed ${item.name} from cart`)
    }
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
    toast.info('Cart cleared')

    // Clear from database if user is logged in
    if (user) {
      supabase.from('cart_items').delete().eq('user_id', user.id)
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
