'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Heart, Search, Filter, ArrowRight, Trophy, CheckCircle2, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CharitiesPage() {
  const [charities, setCharities] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectingId, setSelectingId] = useState<string | null>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchCharities = async () => {
      const { data, error } = await supabase.from('charities').select('*')
      if (error) {
        console.error("Charity Fetch Error:", error)
        alert("Permission Error: Please run the Charity RLS policy SQL.")
      }
      if (data) {
        console.log("Charities fetched:", data.length)
        setCharities(data)
      }
      setLoading(false)
    }
    fetchCharities()
  }, [])

  const handleSelect = async (charityId: string) => {
    setSelectingId(charityId)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      router.push('/auth')
      return
    }

    const { error } = await supabase
      .from('profiles')
      .update({ charity_id: charityId })
      .eq('id', user.id)

    if (error) {
      alert("Error selecting charity: " + error.message)
    } else {
      alert("Charity selected successfully!")
      router.push('/dashboard')
    }
    setSelectingId(null)
  }

  const filteredCharities = charities.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#06080a] text-white relative overflow-hidden selection:bg-yellow-500/30 font-sans">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="/images/golf-bg.png"
          className="w-full h-full object-cover opacity-20 mix-blend-screen scale-110 blur-[1px]"
          alt="Golf"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06080a] via-transparent to-[#06080a] opacity-95" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="fixed top-[-15%] right-[-10%] w-[60%] h-[60%] bg-yellow-500/5 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-20 min-h-screen p-6 md:p-8 flex flex-col gap-12">
        <header className="max-w-[1600px] w-full mx-auto flex justify-between items-center py-4 px-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-2xl shadow-xl">
          <Link href="/dashboard" className="flex items-center gap-4 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-yellow-500 flex items-center justify-center shadow-[0_0_20px_rgba(251,191,36,0.2)] group-hover:rotate-12 transition-transform">
              <Trophy className="w-5 h-5 text-black" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic text-white">HEROES<span className="text-yellow-500">.ID</span></span>
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-[10px] font-black tracking-[0.2em] text-gray-400 hover:text-white uppercase transition-all">RETURN TO DASHBOARD</Link>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[9px] font-black tracking-widest uppercase rounded-full">ACTIVE HUB</div>
          </div>
        </header>

        <main className="max-w-[1600px] w-full mx-auto space-y-16">
          <div className="relative mb-16 max-w-4xl border-l border-white/5 pl-12">
            <div className="absolute top-0 left-0 w-1 h-32 bg-yellow-500 blur-[1px]" />
            <span className="inline-block px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-black tracking-[0.5em] uppercase mb-8 italic">MISSION_ALLOCATION_V.01</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] mb-8 text-white">
              SELECT YOUR <br />
              <span className="text-yellow-500 italic">CHARITY MISSION.</span>
            </h1>
            <p className="text-gray-500 text-lg md:text-xl font-medium italic leading-tight opacity-70">
              Allocated dividend: <span className="text-rose-500 font-black">10% OF PLAYER CONTRIBUTION ($3.00 AUD)</span>. Your selection below determines the direct recipient of your golf legacy.
            </p>
          </div>

          <div className="relative max-w-2xl mb-16">
            <div className="flex items-center p-1 border-white/5 bg-white/[0.01] backdrop-blur-3xl shadow-2xl focus-within:border-yellow-500/50 transition-all rounded-r-3xl">
              <div className="p-4 rounded-2xl">
                <Search className="w-6 h-6 text-yellow-500" />
              </div>
              <input
                type="text"
                placeholder="PROBE_MISSION_DATABASE..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-4 text-xl font-black italic tracking-tighter uppercase placeholder:text-white/20 text-white"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-40 gap-6">
               <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
               <span className="text-[10px] font-black tracking-[0.5em] text-gray-700 uppercase">SYNCHRONIZING GLOBAL MISSIONS...</span>
            </div>
          ) : (
            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-12">
              {filteredCharities.map((c, i) => (
                <div 
                  key={c.id} 
                  className="group relative flex flex-col md:flex-row gap-10 p-10 border-l border-white/5 hover:bg-white/[0.01] hover:border-yellow-500/50 transition-all duration-500 rounded-r-[3rem]"
                >
                  <div className="flex flex-col items-center md:items-start gap-6">
                    <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-rose-500 group-hover:bg-rose-500/10 transition-colors">
                       <Heart className="w-10 h-10" />
                    </div>
                    <div className="text-center md:text-left">
                       <span className="text-[9px] font-black text-gray-700 uppercase tracking-[0.4em] block">Mission_Yield</span>
                       <span className="text-sm font-black text-rose-500 uppercase italic">10% ALLOCATED</span>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-8">
                    <div>
                      <h3 className="text-4xl font-black mb-4 tracking-tighter uppercase italic group-hover:text-yellow-500 transition-colors leading-[0.9]">{c.name}</h3>
                      <p className="text-gray-500 text-xs font-medium italic leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity max-w-lg">
                        {c.description}
                      </p>
                    </div>

                    <div className="w-full md:w-64 flex flex-col gap-4">
                      <button 
                        onClick={() => handleSelect(c.id)}
                        disabled={selectingId === c.id}
                        className="w-full py-6 bg-transparent hover:bg-white border border-white/10 hover:text-black text-white font-black rounded-2xl text-[10px] uppercase tracking-[0.4em] transition-all shadow-xl group-hover:scale-105 active:scale-95 flex items-center justify-center"
                      >
                        {selectingId === c.id ? <Loader2 className="w-5 h-5 animate-spin text-yellow-500" /> : 'DEPLOY MISSION'}
                      </button>
                      <button 
                        onClick={() => alert("Direct Mission Support Initialized: $10.00 AUD Donation Incoming.")}
                        className="text-[9px] font-black text-gray-700 hover:text-rose-500 uppercase tracking-widest transition-colors italic"
                      >
                        + SUPPORT_MISSION_DIRECT
                      </button>
                    </div>
                  </div>

                  <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-10 transition-opacity">
                    <Trophy className="w-16 h-16 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer className="max-w-[1600px] w-full mx-auto py-12 border-t border-white/5 mt-auto">
           <div className="flex justify-between items-center">
              <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest">&copy; 2026 DIGITAL HEROES • MISSION RECOGNITION SYSTEM</p>
              <button onClick={() => router.push('/dashboard')} className="text-[9px] font-black text-gray-600 hover:text-yellow-500 transition-colors uppercase tracking-widest">EXIT TO DASHBOARD</button>
           </div>
        </footer>
      </div>
    </div>
  )
}
