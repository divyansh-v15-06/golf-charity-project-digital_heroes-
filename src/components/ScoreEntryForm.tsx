'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Trophy, Send, Loader2 } from 'lucide-react'

export default function ScoreEntryForm({ onScoreAdded }: { onScoreAdded: () => void }) {
  const [score, setScore] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const numScore = parseInt(score)
    if (isNaN(numScore) || numScore < 1 || numScore > 45) {
      alert("Please enter a valid Stableford score (1-45)")
      return
    }

    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      alert("You must be logged in to enter scores")
      setLoading(false)
      return
    }

    const { error } = await supabase
      .from('scores')
      .insert([{ user_id: user.id, score: numScore, date: new Date().toISOString() }])

    if (error) {
      console.error(error)
      alert("Error adding score. Make sure the database schema is set up.")
    } else {
      setScore('')
      onScoreAdded()
    }
    setLoading(false)
  }

  return (
    <div className="relative group p-1 rounded-[2.5rem] bg-white/5 border border-white/5 transition-all hover:bg-white/[0.08] shadow-xl overflow-hidden">
      {/* Abstract Golf Pattern BG */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full" />
      
      <div className="relative p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
             <Trophy className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase tracking-tighter">Round Entry</h3>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Stableford Tournament</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="number"
              min="1"
              max="45"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="00"
              className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-6 py-5 text-4xl font-black text-center focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-white/20"
              required
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-black text-gray-700 uppercase tracking-widest">PTS</span>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-white text-black disabled:opacity-50 py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all active:scale-95 group shadow-lg shadow-emerald-500/10"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
            LOG PERFORMANCE
          </button>
        </form>
        <p className="mt-8 text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] leading-relaxed opacity-50 text-center">
          Official tournament range: 1-45 Stableford
        </p>
      </div>
    </div>
  )
}
