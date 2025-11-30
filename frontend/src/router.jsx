import { createBrowserRouter, redirect } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import ProductForm from './pages/ProductForm'
import Categories from './pages/Categories'
import CategoryProducts from './pages/CategoryProducts'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import OrderHistory from './pages/OrderHistory'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'
import ErrorPage from './pages/ErrorPage'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './components/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import AdminOrders from './pages/admin/Orders'
import { supabase, PRODUCTS_TABLE } from './lib/supabase'

// ============ LOADERS ============

// Loader for ProductList - fetches all products from Supabase with filters
export async function productsLoader({ request }) {
  try {
    const url = new URL(request.url)
    const q = url.searchParams.get('q')
    const category = url.searchParams.get('category')
    const minPrice = url.searchParams.get('minPrice')
    const maxPrice = url.searchParams.get('maxPrice')
    const sort = url.searchParams.get('sort') || 'newest'

    let query = supabase
      .from(PRODUCTS_TABLE)
      .select('*')

    // Apply filters
    if (q) {
      query = query.ilike('name', `%${q}%`)
    }

    if (category) {
      query = query.ilike('category', category)
    }

    if (minPrice) {
      query = query.gte('price', parseFloat(minPrice))
    }

    if (maxPrice) {
      query = query.lte('price', parseFloat(maxPrice))
    }

    // Apply sorting
    switch (sort) {
      case 'price_asc':
        query = query.order('price', { ascending: true })
        break
      case 'price_desc':
        query = query.order('price', { ascending: false })
        break
      case 'name_asc':
        query = query.order('name', { ascending: true })
        break
      case 'newest':
      default:
        query = query.order('created_at', { ascending: false })
        break
    }

    const { data: products, error } = await query

    if (error) {
      throw new Error(error.message)
    }

    return { products: products || [] }
  } catch (error) {
    throw new Response('Failed to load products. Check your Supabase connection.', {
      status: 500,
      statusText: error.message,
    })
  }
}

// Loader for ProductForm (edit mode) - fetches single product from Supabase
export async function productLoader({ params }) {
  try {
    const { data: product, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select('*')
      .eq('id', params.id)
      .single()

    if (error) {
      throw new Response('Product not found', { status: 404 })
    }

    return { product }
  } catch (error) {
    throw new Response('Failed to load product', {
      status: 500,
      statusText: error.message,
    })
  }
}

// Loader for CategoryProducts - fetches products filtered by category
export async function categoryProductsLoader({ params }) {
  try {
    const { categoryId } = params
    const { data: products, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select('*')
      .ilike('category', categoryId)
      .order('id', { ascending: true })

    if (error) {
      throw new Error(error.message)
    }

    return { products: products || [] }
  } catch (error) {
    throw new Response('Failed to load category products', {
      status: 500,
      statusText: error.message,
    })
  }
}

// Loader for ProductDetail - fetches single product for detail view
export async function productDetailLoader({ params }) {
  try {
    const { data: product, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select('*')
      .eq('id', params.id)
      .single()

    if (error) {
      throw new Response('Product not found', { status: 404 })
    }

    return { product }
  } catch (error) {
    throw new Response('Failed to load product details', {
      status: 500,
      statusText: error.message,
    })
  }
}

// ============ ACTIONS ============

// Action for creating/updating products in Supabase
export async function productAction({ request, params }) {
  const formData = await request.formData()
  const { id } = params

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'You must be logged in to manage products.' }
  }

  const isAdmin =
    user.app_metadata?.is_admin === true || user.user_metadata?.is_admin === true

  if (!isAdmin) {
    return { error: 'Only admins can manage products.' }
  }

  const productData = {
    name: formData.get('name'),
    price: parseFloat(formData.get('price')),
    category: formData.get('category'),
    description: formData.get('description'),
    image_url: formData.get('image_url') || null,
  }

  try {
    let error

    if (id) {
      // UPDATE existing product
      const result = await supabase
        .from(PRODUCTS_TABLE)
        .update(productData)
        .eq('id', id)

      error = result.error
    } else {
      // INSERT new product
      const result = await supabase
        .from(PRODUCTS_TABLE)
        .insert([productData])

      error = result.error
    }

    if (error) {
      throw new Error(error.message)
    }

    // Redirect to products list after successful save
    return redirect('/products')
  } catch (error) {
    // Return error to be displayed in the form
    return { error: error.message }
  }
}

// Action for deleting products from Supabase
export async function deleteProductAction({ params }) {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return { error: 'You must be logged in to manage products.' }
    }

    const isAdmin =
      user.app_metadata?.is_admin === true || user.user_metadata?.is_admin === true

    if (!isAdmin) {
      return { error: 'Only admins can manage products.' }
    }

    const { error } = await supabase
      .from(PRODUCTS_TABLE)
      .delete()
      .eq('id', params.id)

    if (error) {
      throw new Error(error.message)
    }

    return redirect('/products')
  } catch (error) {
    return { error: error.message }
  }
}

// ============ ROUTER CONFIGURATION ============

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'signup',
        element: <Signup />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: 'products',
        element: (
          <ProtectedRoute>
            <ProductList />
          </ProtectedRoute>
        ),
        loader: productsLoader,
        errorElement: <ErrorPage />,
      },
      {
        path: 'products/new',
        element: (
          <ProtectedRoute requireAdmin={true}>
            <ProductForm />
          </ProtectedRoute>
        ),
        action: productAction,
        errorElement: <ErrorPage />,
      },
      {
        path: 'products/edit/:id',
        element: (
          <ProtectedRoute requireAdmin={true}>
            <ProductForm />
          </ProtectedRoute>
        ),
        loader: productLoader,
        action: productAction,
        errorElement: <ErrorPage />,
      },
      {
        path: 'products/delete/:id',
        action: deleteProductAction,
      },
      {
        path: 'categories',
        element: <ProtectedRoute><Categories /></ProtectedRoute>,
        errorElement: <ErrorPage />,
      },
      {
        path: 'categories/:categoryId',
        element: <ProtectedRoute><CategoryProducts /></ProtectedRoute>,
        loader: categoryProductsLoader,
        errorElement: <ErrorPage />,
      },
      {
        path: 'products/:id',
        element: <ProtectedRoute><ProductDetail /></ProtectedRoute>,
        loader: productDetailLoader,
        errorElement: <ErrorPage />,
      },
      {
        path: 'cart',
        element: <ProtectedRoute><Cart /></ProtectedRoute>,
        errorElement: <ErrorPage />,
      },
      {
        path: 'checkout',
        element: <ProtectedRoute><Checkout /></ProtectedRoute>,
        errorElement: <ErrorPage />,
      },
      {
        path: 'orders',
        element: <ProtectedRoute><OrderHistory /></ProtectedRoute>,
        errorElement: <ErrorPage />,
      },
      {
        path: 'wishlist',
        element: <ProtectedRoute><Wishlist /></ProtectedRoute>,
        errorElement: <ErrorPage />,
      },
      {
        path: 'profile',
        element: <ProtectedRoute><Profile /></ProtectedRoute>,
        errorElement: <ErrorPage />,
      },
    ],
  },
  // Admin Routes
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireAdmin={true}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => redirect('/admin/dashboard')
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'orders',
        element: <AdminOrders />
      },
      {
        path: 'customers',
        element: <div className="text-white p-10">Customer Management Coming Soon</div>
      },
      {
        path: 'settings',
        element: <div className="text-white p-10">Settings Coming Soon</div>
      }
    ]
  }
])

export default router
