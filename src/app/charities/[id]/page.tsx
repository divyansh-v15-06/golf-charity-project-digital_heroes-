'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useParams, useRouter } from 'next/navigation'
import { Heart, ArrowLeft, Calendar, MapPin, Trophy, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function CharityProfilePage() {
  const { id } = useParams()
  const [charity, setCharity] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchCharity = async () => {
      const { data } = await supabase
        .from('charities')
        .select('*')
        .eq('id', id)
        .single()
      
      if (data) setCharity(data)
      setLoading(false)
    }
    fetchCharity()
  }, [id])

  if (loading) return <div className="min-h-screen bg-[#0a0f14] flex items-center justify-center text-white">Loading...</div>
  if (!charity) return <div className="min-h-screen bg-[#0a0f14] flex items-center justify-center text-white">Charity not found.</div>

  return (
    <div className="min-h-screen bg-[#0a0f14] text-white">
      {/* Mini Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link href="/charities" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Back to Directory
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Logo/Image */}
          <div className="w-full md:w-1/3 aspect-square glass-card flex items-center justify-center p-12">
            <Heart className="w-24 h-24 text-rose-500" />
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
              Featured Partner
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">{charity.name}</h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-8">
              {charity.description}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="flex items-center gap-3 text-gray-300">
                <Calendar className="w-5 h-5 text-emerald-500" />
                <span>Active since 2016</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-emerald-500" />
                <span>Global Reach</span>
              </div>
            </div>

            <button className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 px-10 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-emerald-900/20 active:scale-95">
              Support this Charity
            </button>
          </div>
        </div>

        {/* Impact Stats */}
        <section className="mt-24 pt-24 border-t border-white/10 grid md:grid-cols-3 gap-12">
          <div>
            <h4 className="text-emerald-500 font-bold mb-2 uppercase tracking-widest text-xs">Total Impact</h4>
            <p className="text-3xl font-bold">₹10.5M+</p>
            <p className="text-gray-500 text-sm mt-1">Raised through our platform</p>
          </div>
          <div>
            <h4 className="text-emerald-500 font-bold mb-2 uppercase tracking-widest text-xs">Active Supporters</h4>
            <p className="text-3xl font-bold">2,400+</p>
            <p className="text-gray-500 text-sm mt-1">Golfers contributing monthly</p>
          </div>
          <div>
            <h4 className="text-emerald-500 font-bold mb-2 uppercase tracking-widest text-xs">Verification Score</h4>
            <p className="text-3xl font-bold">100%</p>
            <p className="text-gray-500 text-sm mt-1">Full transparency audited</p>
          </div>
        </section>
      </div>
    </div>
  )
}
