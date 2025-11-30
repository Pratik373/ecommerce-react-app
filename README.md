# 🛍️ ProductHub - Modern E-Commerce Platform

A full-featured, production-ready e-commerce platform built with **React 18**, **React Router v6.4+**, **Tailwind CSS**, and **Supabase**. Features a beautiful dark-themed UI, complete shopping experience, and powerful admin dashboard.

![ProductHub Home](./assets/screenshot-home.png)

## ✨ Features

### 🛒 User Features
- **Product Browsing** - Browse products with advanced filtering and sorting
- **Category Navigation** - Shop by category with beautiful category cards
- **Product Details** - Detailed product pages with reviews and ratings
- **Shopping Cart** - Add, remove, and manage cart items
- **Wishlist** - Save favorite products for later
- **Checkout** - Complete purchase flow with order summary
- **Order History** - Track past orders and order status
- **User Authentication** - Secure signup, login, and password recovery
- **User Profile** - Manage account information and preferences
- **Product Reviews** - Rate and review purchased products

### 👨‍💼 Admin Features
- **Admin Dashboard** - Comprehensive analytics with revenue charts
- **Product Management** - Full CRUD operations for products
- **Order Management** - View and manage customer orders
- **Customer Management** - Track customer data and activity
- **Real-time Analytics** - Revenue tracking, order statistics, and trends

## 📸 Screenshots

### Home Page
![Home Page](./assets/screenshot-home.png)

### Shop by Category
![Categories](./assets/screenshot-categories.png)

### Product Listing
![Products](./assets/screenshot-products.png)

### Product Details
![Product Detail](./assets/screenshot-product-detail.png)

### Admin Dashboard
![Admin Dashboard](./assets/screenshot-admin-dashboard.png)

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool and dev server
- **React Router v6.4+** - Data Router API with loaders and actions
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Powerful charting library for analytics
- **date-fns** - Modern date utility library

### Backend & Database
- **Supabase** - PostgreSQL database with real-time capabilities
- **Supabase Auth** - Built-in authentication and user management
- **Row Level Security (RLS)** - Database-level security policies

### Modern React Router Features
- ✅ **Data Router API** - `createBrowserRouter` for enhanced routing
- ✅ **Loaders** - Pre-fetch data before rendering (no useEffect!)
- ✅ **Actions** - Declarative form handling and mutations
- ✅ **Error Boundaries** - Graceful error handling at route level
- ✅ **Protected Routes** - Authentication and authorization guards
- ✅ **Nested Routes** - Layouts with `<Outlet>` components

## 📁 Project Structure

```
ProductHub/
├── frontend/                    # React Frontend Application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── AdminLayout.jsx  # Admin dashboard layout
│   │   │   ├── ProtectedRoute.jsx # Route guards
│   │   │   ├── ProductCard.jsx  # Product display card
│   │   │   └── ReviewList.jsx   # Product reviews
│   │   ├── contexts/            # React Context providers
│   │   │   ├── AuthContext.jsx  # Authentication state
│   │   │   ├── CartContext.jsx  # Shopping cart state
│   │   │   └── WishlistContext.jsx # Wishlist state
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx         # Landing page
│   │   │   ├── ProductList.jsx  # Product listing with filters
│   │   │   ├── ProductDetail.jsx # Product details page
│   │   │   ├── Categories.jsx   # Category browsing
│   │   │   ├── Cart.jsx         # Shopping cart
│   │   │   ├── Checkout.jsx     # Checkout flow
│   │   │   ├── OrderHistory.jsx # User orders
│   │   │   ├── Wishlist.jsx     # Saved products
│   │   │   ├── Profile.jsx      # User profile
│   │   │   ├── Login.jsx        # User login
│   │   │   ├── Signup.jsx       # User registration
│   │   │   └── admin/           # Admin pages
│   │   │       ├── Dashboard.jsx # Analytics dashboard
│   │   │       └── Orders.jsx   # Order management
│   │   ├── lib/
│   │   │   └── supabase.js      # Supabase client config
│   │   ├── utils/
│   │   │   └── meta.js          # SEO utilities
│   │   ├── router.jsx           # Router configuration
│   │   ├── App.jsx              # Main app layout
│   │   ├── main.jsx             # App entry point
│   │   └── index.css            # Global styles
│   ├── scripts/
│   │   └── create-admin.js      # Admin user creation script
│   ├── .env.example             # Environment variables template
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── assets/                      # Screenshots and images
├── *.sql                        # Database migration scripts
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Supabase Account** (free tier available)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/producthub.git
cd producthub
```

### 2. Install Dependencies

```bash
cd frontend
npm install
```

### 3. Setup Supabase Database

#### Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Wait for the database to be provisioned

#### Create Database Tables

Run the following SQL scripts in the Supabase SQL Editor (in order):

1. **CREATE_TABLE.sql** - Creates the products table
2. **EXPAND_DATABASE.sql** - Adds additional tables (orders, reviews, etc.)
3. **ENABLE_RLS.sql** - Enables Row Level Security
4. **FIX_PROFILES.sql** - Sets up user profiles
5. **ADD_PRODUCT_IMAGES.sql** - Adds sample product data

#### Get API Credentials

1. Go to **Project Settings** > **API**
2. Copy your **Project URL** and **anon/public key**

### 4. Configure Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Run the Application

```bash
cd frontend
npm run dev
```

The application will be available at **http://localhost:5173**

### 6. Create Admin User

To access admin features, create an admin user:

```bash
cd frontend
npm run create-admin
```

Follow the prompts to create an admin account.

## 📖 User Guide

### For Customers

#### 1. **Create an Account**
- Click **Sign Up** in the navigation
- Enter your email and password
- Verify your email (check spam folder)

#### 2. **Browse Products**
- Navigate to **Products** to see all items
- Use filters to narrow down by category, price range
- Sort by price, name, or newest arrivals

#### 3. **Shop by Category**
- Visit **Categories** page
- Click on any category card to see products in that category

#### 4. **View Product Details**
- Click on any product card
- See detailed information, images, and reviews
- Add to cart or wishlist

#### 5. **Manage Cart**
- Click the cart icon in navigation
- Adjust quantities or remove items
- Proceed to checkout

#### 6. **Complete Purchase**
- Review order summary
- Enter shipping information
- Confirm order

#### 7. **Track Orders**
- Go to **Order History** in your profile
- View order status and details

#### 8. **Leave Reviews**
- Visit a product you've purchased
- Rate and write a review
- Help other customers make informed decisions

## 👨‍💼 Admin Guide

### Accessing Admin Panel

1. Log in with an admin account
2. Navigate to `/admin` or click **Dashboard** in navigation
3. Admin panel will only be visible to admin users

### Admin Features

#### 1. **Dashboard Overview**
- View total revenue, orders, and reviews
- Analyze revenue trends with interactive charts
- See recent customer reviews
- Monitor key performance metrics

#### 2. **Product Management**
- **Add Products**: Click **Add New Product** button
  - Enter product name, price, category
  - Add description and image URL
  - Submit to create
- **Edit Products**: Click **Edit** on any product
  - Modify product details
  - Update pricing or availability
- **Delete Products**: Click **Delete** on any product
  - Confirm deletion
  - Product is removed from database

#### 3. **Order Management**
- View all customer orders
- Filter by status (pending, processing, completed)
- Update order status
- View customer details

#### 4. **Customer Management**
- View registered customers
- Track customer activity
- Manage customer accounts

## 🔧 Configuration

### Tailwind CSS

The project uses a custom Tailwind configuration with:
- Dark theme as default
- Custom color palette
- Responsive breakpoints
- Custom animations

### Supabase Configuration

Key tables:
- **products** - Product catalog
- **profiles** - User profiles with admin flags
- **orders** - Customer orders
- **reviews** - Product reviews
- **cart_items** - Shopping cart data

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |

## 🧪 Testing

### Manual Testing Checklist

#### User Flow
- [ ] Sign up new account
- [ ] Log in with credentials
- [ ] Browse products
- [ ] Filter and sort products
- [ ] View product details
- [ ] Add items to cart
- [ ] Add items to wishlist
- [ ] Complete checkout
- [ ] View order history
- [ ] Leave product review

#### Admin Flow
- [ ] Access admin dashboard
- [ ] View analytics and charts
- [ ] Create new product
- [ ] Edit existing product
- [ ] Delete product
- [ ] View orders
- [ ] Manage customers

## 🚢 Deployment

### Build for Production

```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod
```

### Environment Variables

Don't forget to set environment variables in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 🎯 Key Learning Points

This project demonstrates:

### Modern React Patterns
- ✅ React 18 features and hooks
- ✅ Context API for global state
- ✅ Custom hooks for reusable logic
- ✅ Component composition

### React Router v6.4+ Features
- ✅ Data Router API with `createBrowserRouter`
- ✅ Loaders for data fetching (replaces useEffect)
- ✅ Actions for form submissions (replaces manual fetch)
- ✅ Error boundaries for graceful error handling
- ✅ Protected routes with authentication guards
- ✅ Nested routing with layouts

### Backend Integration
- ✅ Supabase PostgreSQL database
- ✅ Real-time data synchronization
- ✅ Authentication and authorization
- ✅ Row Level Security (RLS)
- ✅ File storage for images

### UI/UX Best Practices
- ✅ Responsive design
- ✅ Dark theme implementation
- ✅ Loading states and error handling
- ✅ Form validation
- ✅ Accessibility considerations

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with modern React and React Router patterns
- Inspired by production e-commerce platforms
- UI design influenced by contemporary web design trends

---

**Built with ❤️ using React, Vite, and Supabase**
