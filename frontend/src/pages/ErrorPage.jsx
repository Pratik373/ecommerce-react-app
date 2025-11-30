import { useRouteError, Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { setDocumentTitle, routeMeta } from '../utils/meta'

function ErrorPage() {
  const error = useRouteError()
  const navigate = useNavigate()

  useEffect(() => {
    setDocumentTitle(routeMeta.error.title)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-12 max-w-2xl w-full text-center">
        <div className="text-8xl mb-6">⚠️</div>
        
        <h1 className="text-4xl font-bold text-red-600 mb-4">
          Oops! Something went wrong
        </h1>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
          <p className="text-lg font-semibold text-red-800 mb-2">
            {error.status ? `Error ${error.status}` : 'Error'}
          </p>
          <p className="text-red-700">
            {error.statusText || error.message || 'An unexpected error occurred'}
          </p>
        </div>

        {error.status === 404 && (
          <p className="text-gray-600 mb-8">
            The page or resource you're looking for doesn't exist.
          </p>
        )}

        {error.status === 500 && (
          <div className="text-left bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded">
            <p className="text-sm text-gray-700">
              <strong>💡 Troubleshooting:</strong>
            </p>
            <ul className="text-sm text-gray-700 list-disc list-inside mt-2">
              <li>Check your Supabase configuration in .env file</li>
              <li>Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set</li>
              <li>Make sure your Supabase project is active</li>
              <li>Check if the 'products' table exists in Supabase</li>
            </ul>
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
          >
            ← Go Back
          </button>
          <Link
            to="/"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            🏠 Go Home
          </Link>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>Error caught by React Router's error boundary</p>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage
