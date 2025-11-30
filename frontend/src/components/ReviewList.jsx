import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Star, User } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function ReviewList({ productId }) {
    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchReviews()
    }, [productId])

    const fetchReviews = async () => {
        try {
            const { data, error } = await supabase
                .from('reviews')
                .select(`
          *,
          profile:profiles(full_name, avatar_url)
        `)
                .eq('product_id', productId)
                .order('created_at', { ascending: false })

            if (error) throw error
            setReviews(data || [])
        } catch (error) {
            console.error('Error fetching reviews:', error)
        } finally {
            setLoading(false)
        }
    }

    const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / (reviews.length || 1)

    if (loading) return <div className="text-slate-400">Loading reviews...</div>

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl font-bold text-white">{averageRating.toFixed(1)}</div>
                <div>
                    <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`w-5 h-5 ${star <= Math.round(averageRating)
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : 'text-slate-600'
                                    }`}
                            />
                        ))}
                    </div>
                    <p className="text-slate-400 text-sm">{reviews.length} reviews</p>
                </div>
            </div>

            <div className="space-y-6">
                {reviews.length === 0 ? (
                    <p className="text-slate-400 italic">No reviews yet. Be the first to review!</p>
                ) : (
                    reviews.map((review) => (
                        <div key={review.id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    {review.profile?.avatar_url ? (
                                        <img
                                            src={review.profile.avatar_url}
                                            alt={review.profile.full_name}
                                            className="w-10 h-10 rounded-full object-cover border border-white/10"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center border border-white/10">
                                            <User className="w-5 h-5 text-slate-400" />
                                        </div>
                                    )}
                                    <div>
                                        <h4 className="text-white font-medium">
                                            {review.profile?.full_name || 'Anonymous User'}
                                        </h4>
                                        <p className="text-slate-500 text-xs">
                                            {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-4 h-4 ${star <= review.rating
                                                    ? 'text-yellow-400 fill-yellow-400'
                                                    : 'text-slate-700'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                            <p className="text-slate-300 leading-relaxed">{review.comment}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
