import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { useState } from 'react'
import type { Review } from '@/lib/data'

interface ReviewItemProps {
  review: Review
}

export function ReviewItem({ review }: ReviewItemProps) {
  const [votes, setVotes] = useState({
    likes: review.likes,
    dislikes: review.dislikes,
    active: null as 'like' | 'dislike' | null,
  })

  const handleVote = (type: 'like' | 'dislike') => {
    if (votes.active === type) {
      setVotes({
        ...votes,
        [type === 'like' ? 'likes' : 'dislikes']:
          votes[type === 'like' ? 'likes' : 'dislikes'] - 1,
        active: null,
      })
    } else {
      const updates = { ...votes }
      if (votes.active)
        updates[votes.active === 'like' ? 'likes' : 'dislikes'] -= 1
      updates[type === 'like' ? 'likes' : 'dislikes'] += 1
      updates.active = type
      setVotes(updates)
    }
  }

  return (
    // Gestalt: Closure - Review contained in card, Similarity - uniform card styling
    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
      {/* Gestalt: Proximity - User info and actions grouped */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[11px] font-bold text-slate-600">
            {review.user[0]}
          </div>
          <span className="text-sm font-semibold text-slate-900">
            {review.user}
          </span>
        </div>
        {/* Gestalt: Similarity - uniform button styling */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleVote('like')}
            className={`flex items-center gap-1.5 transition ${votes.active === 'like' ? 'text-green-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <ThumbsUp
              size={14}
              fill={votes.active === 'like' ? 'currentColor' : 'none'}
            />
            <span className="text-[11px] font-mono font-bold">
              {votes.likes}
            </span>
          </button>
          <button
            onClick={() => handleVote('dislike')}
            className={`flex items-center gap-1.5 transition ${votes.active === 'dislike' ? 'text-rose-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <ThumbsDown
              size={14}
              fill={votes.active === 'dislike' ? 'currentColor' : 'none'}
            />
            <span className="text-[11px] font-mono font-bold">
              {votes.dislikes}
            </span>
          </button>
        </div>
      </div>
      {/* Typography: body text style */}
      <p className="text-sm text-slate-600 leading-relaxed italic">
        "{review.comment}"
      </p>
    </div>
  )
}
