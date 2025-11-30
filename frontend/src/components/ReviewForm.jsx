import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { Star, Send } from 'lucide-react'

export default function ReviewForm({ productId, onReviewSubmitted }) {
    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')
    const [loading, setLoading] = useState(false)
    const [hoveredStar, setHoveredStar] = useState(0)
    const { user } = useAuth()

    if (!user) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <p className="text-slate-400 mb-4">Please login to write a review.</p>
                <a href="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                    Login Now
                </a>
            </div>
        )
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            // Check if user already reviewed
            const { data: existingReview } = await supabase
                .from('reviews')
                .select('id')
                .eq('user_id', user.id)
                .eq('product_id', productId)
                .single()

            if (existingReview) {
                alert('You have already reviewed this product.')
                setLoading(false)
                return
            }

            const { error } = await supabase
                .from('reviews')
                .insert([
                    {
                        user_id: user.id,
                        product_id: productId,
                        rating,
                        comment
                    }
                ])

            if (error) throw error

            setComment('')
            setRating(5)
            if (onReviewSubmitted) onReviewSubmitted()
            alert('Review submitted successfully!')
        } catch (error) {
            console.error('Error submitting review:', error)
            alert('Failed to submit review')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6">Write a Review</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Rating</label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoveredStar(star)}
                                onMouseLeave={() => setHoveredStar(0)}
                                className="focus:outline-none transition-transform hover:scale-110"
                            >
                                <Star
                                    className={`w-8 h-8 ${star <= (hoveredStar || rating)
                                            ? 'text-yellow-400 fill-yellow-400'
                                            : 'text-slate-600'
                                        }`}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Your Review</label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                        rows={4}
                        className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                        placeholder="Share your thoughts about this product..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? (
                        'Submitting...'
                    ) : (
                        <>
                            <Send className="w-4 h-4" /> Submit Review
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}
