// Utility function to set document title
export function setDocumentTitle(title) {
  document.title = `${title} | ProductHub`
}

// Meta information for each route
export const routeMeta = {
  home: {
    title: 'Home',
    description: 'Welcome to ProductHub - A modern CRUD application',
  },
  products: {
    title: 'All Products',
    description: 'Browse all available products',
  },
  productNew: {
    title: 'Add New Product',
    description: 'Create a new product',
  },
  productEdit: {
    title: 'Edit Product',
    description: 'Update product details',
  },
  error: {
    title: 'Error',
    description: 'Something went wrong',
  },
}
