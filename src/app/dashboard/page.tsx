'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import ScoreEntryForm from '@/components/ScoreEntryForm'
import { Trophy, TrendingUp, Heart, LogOut, CheckCircle2, ArrowRight, Shield, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function DashboardPage() {
  const [scores, setScores] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [unclaimedWins, setUnclaimedWins] = useState<any[]>([])
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const fetchScores = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/auth')
      return
    }
    setUser(user)

    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5)

    if (data) setScores(data)
  }

  const fetchProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('profiles')
      .select('*, charity:charities(*)')
      .eq('id', user.id)
      .single()

    if (data) setProfile(data)
  }

  useEffect(() => {
    const init = async () => {
      await fetchProfile()
      await fetchScores()
      // Fetch unclaimed wins
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: wins } = await supabase
          .from('winners')
          .select('*, draws(*)')
          .eq('user_id', user.id)
          .eq('verification_status', 'pending')
        if (wins) setUnclaimedWins(wins)
      }
      setLoading(false)
    }
    init()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const handleStripeCheckout = async () => {
    if (!user) {
      alert("Authentication required. Please sign in.")
      router.push('/auth')
      return
    }
    
    setIsCheckingOut(true)
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      })
      const { url, error } = await resp.json()
      if (url) {
        window.location.href = url
      } else {
        alert('Stripe Session Error: ' + error)
      }
    } catch (err) {
      console.error(err)
      alert('Subscription failed to initialize.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  const handleUploadProof = async (winnerId: string, url: string) => {
    if (!url) return
    const { error } = await supabase
      .from('winners')
      .update({ proof_url: url })
      .eq('id', winnerId)
    
    if (error) {
      alert("Error uploading proof: " + error.message)
    } else {
      alert("Proof submitted for verification!")
      window.location.reload()
    }
  }

  if (loading) return <div className="min-h-screen bg-[#0a0f14] flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-[#06080a] text-white relative overflow-hidden selection:bg-yellow-500/30 font-sans">
      {/* Cinematic Background + Structural Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="/images/golf-bg.png"
          className="w-full h-full object-cover opacity-20 mix-blend-screen scale-110 blur-[1px]"
          alt="Golf"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06080a] via-transparent to-[#06080a] opacity-95" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Organic Light Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-yellow-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* INTERACTION LAYER */}
      <div className="relative z-20 min-h-screen p-6 md:p-8 flex flex-col gap-8">
        
        {/* TOP NAV - Standard Density */}
        <header className="max-w-[1600px] w-full mx-auto flex justify-between items-center py-4 px-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-2xl shadow-xl">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => router.push('/')}>
            <div className="w-10 h-10 rounded-xl bg-yellow-500 flex items-center justify-center shadow-[0_0_20px_rgba(251,191,36,0.2)]">
              <Trophy className="w-5 h-5 text-black" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">HEROES<span className="text-yellow-500">.ID</span></span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex flex-col items-end">
               <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Active Member</span>
               <span className="text-xs font-bold text-white tracking-tight">{user?.email}</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <button onClick={handleLogout} className="flex items-center gap-2 text-rose-500 hover:text-white font-black transition-colors group">
              <span className="text-[10px] tracking-[0.2em] uppercase">SECURE EXIT</span>
              <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </header>

        {/* MAIN DASHBOARD CONTENT - Increased Density */}
        <div className="max-w-[1700px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: MEMBER STATS (Technical Sideboard) */}
          <div className="lg:col-span-3 lg:sticky lg:top-8 self-start">
             <div className="relative py-12 px-8 border-l border-white/5 bg-white/[0.01] rounded-r-[3rem]">
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-yellow-500/20" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/5" />
                
                <div className="space-y-12">
                   <div>
                      <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 border border-yellow-500/20 mb-6 font-black text-xs">A.01</div>
                      <h2 className="text-5xl font-black tracking-tighter uppercase italic text-white leading-[0.8]">PLAYER <br /><span className="text-yellow-500">LEGACY.</span></h2>
                   </div>

                   <div className="space-y-6 border-t border-white/5 pt-8">
                      <div className="flex flex-col">
                         <span className="text-[9px] font-black text-gray-700 uppercase tracking-widest leading-none mb-2">Stableford AVG</span>
                         <span className="text-4xl font-black text-white italic">{scores.length > 0 ? (scores.reduce((a, b) => a + b.score, 0) / scores.length).toFixed(1) : '---'}</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-[9px] font-black text-gray-700 uppercase tracking-widest leading-none mb-2">Verified Logs</span>
                         <span className="text-4xl font-black text-white italic">{scores.length} <span className="text-xs text-yellow-500/50 not-italic uppercase tracking-widest ml-2">Active</span></span>
                      </div>
                   </div>

                   <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                      <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-3">Associated Mission</p>
                      <p className="text-xs font-black text-rose-500 uppercase italic truncate">{profile?.charity?.name || "Global_Impact_Ready"}</p>
                   </div>

                   {/* REPOSITIONED: Subscription Plan */}
                   <div className="pt-8 border-t border-white/5 space-y-6">
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-black text-gray-700 uppercase tracking-widest">NETWORK_TIER</span>
                         <span className={`text-[10px] font-black uppercase italic ${profile?.subscription_status === 'active' ? 'text-green-500' : 'text-yellow-500'}`}>
                            {profile?.subscription_status === 'active' ? 'AUTHENTICATED' : 'LEGACY_FREE'}
                         </span>
                      </div>
                      
                      <button 
                        onClick={handleStripeCheckout}
                        disabled={isCheckingOut}
                        className="w-full py-5 bg-white hover:bg-yellow-500 text-black font-black rounded-2xl text-[10px] uppercase tracking-widest transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                         {isCheckingOut ? (
                           <Loader2 className="w-4 h-4 animate-spin text-yellow-500" />
                         ) : (
                           <>
                             <span>{profile?.subscription_status === 'active' ? 'UPGRADE STATUS' : 'ACTIVATE $30 AUD'}</span>
                             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                           </>
                         )}
                      </button>
                      
                      {profile?.subscription_status !== 'active' && (
                        <p className="text-[9px] font-medium text-gray-600 italic leading-tight text-center">
                          Verification required for tournament draw eligibility.
                        </p>
                      )}
                   </div>
                </div>
             </div>
          </div>

          {/* MAIN COLUMN (Technical Grid Area) */}
          <div className="lg:col-span-9 space-y-12">
             
             {/* WINNER ALERT - Requirement Closure */}
             {unclaimedWins.length > 0 && (
               <div className="relative p-1 border-white/5 bg-rose-500/[0.02] rounded-[3rem] overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-transparent" />
                  <div className="p-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex-1">
                       <div className="flex items-center gap-4 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center animate-bounce">
                             <Trophy className="w-6 h-6 text-rose-500" />
                          </div>
                          <span className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] italic">WIN_SEQUENCE_DETECTED</span>
                       </div>
                       <h2 className="text-4xl font-black tracking-tighter uppercase italic text-white mb-2">CLAIM YOUR <span className="text-rose-500">JACKPOT.</span></h2>
                       <p className="text-gray-500 text-xs font-black uppercase tracking-widest leading-relaxed">
                          Validation required. Submit tournament score screenshot to release total payout.
                       </p>
                    </div>

                    <div className="w-full md:w-96 space-y-4">
                       <input 
                         type="text" 
                         id="proof-url"
                         placeholder="HTTPS_EVIDENCE_LINK..." 
                         className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 px-6 text-xs font-black italic tracking-widest text-white placeholder:text-white/20 focus:border-rose-500/50 outline-none transition-all"
                       />
                       <button 
                         onClick={() => {
                           const val = (document.getElementById('proof-url') as HTMLInputElement).value
                           handleUploadProof(unclaimedWins[0].id, val)
                         }}
                         className="w-full py-5 bg-rose-500 hover:bg-white text-black font-black rounded-2xl text-[10px] uppercase tracking-[0.4em] transition-all shadow-xl active:scale-95"
                       >
                         SUBMIT_PROOF_SEQUENCE
                       </button>
                    </div>
                  </div>
               </div>
             )}
             
             {/* 1. OPERATIONS PIPELINE */}
             <div className="relative border-t border-white/5 pt-10">
                <div className="flex items-center gap-6 mb-8">
                   <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(251,191,36,0.6)]" />
                   <h3 className="text-[10px] font-black tracking-[0.6em] text-gray-700 uppercase">Operational Pipeline</h3>
                   <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <Link href="/charities" className="group p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all relative overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6">
                         <Heart className="w-5 h-5 text-rose-500" />
                      </div>
                      <p className="text-xs font-black uppercase tracking-widest text-white italic">Switch Mission</p>
                      <ArrowRight className="absolute bottom-8 right-8 w-4 h-4 text-white/10 group-hover:text-yellow-500 group-hover:translate-x-1 transition-all" />
                   </Link>
                   
                   <button onClick={() => window.location.reload()} className="group p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all text-left relative overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6">
                         <TrendingUp className="w-5 h-5 text-yellow-500" />
                      </div>
                      <p className="text-xs font-black uppercase tracking-widest text-white italic">Sync Network</p>
                      <div className="absolute bottom-10 right-10 w-1 h-3 bg-yellow-500 group-hover:scale-y-150 transition-transform" />
                   </button>

                   {profile?.role === 'admin' && (
                     <Link href="/admin" className="group p-8 rounded-3xl border border-yellow-500/10 bg-yellow-500/[0.02] hover:bg-yellow-500/[0.05] transition-all relative overflow-hidden">
                        <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6">
                           <Shield className="w-5 h-5 text-yellow-500" />
                        </div>
                        <p className="text-xs font-black uppercase tracking-widest text-yellow-500 italic">Admin Command</p>
                        <CheckCircle2 className="absolute bottom-8 right-8 w-4 h-4 text-yellow-500/20 group-hover:text-yellow-500 transition-colors" />
                     </Link>
                   )}
                </div>
             </div>

             <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
                
                {/* 2. ROUND ENTRY - Seamless Form Area */}
                <div className="xl:col-span-12 p-12 rounded-[4rem] bg-white/[0.01] border-t border-white/5 backdrop-blur-3xl relative">
                   <div className="flex items-center gap-6 mb-12">
                      <div className="h-[2px] w-24 bg-yellow-500/50" />
                      <h3 className="text-2xl font-black italic tracking-[0.2em] uppercase text-white">Entry Protocol</h3>
                   </div>
                   <ScoreEntryForm onScoreAdded={fetchScores} />
                </div>

             </div>

             {/* 4. CAREER HISTORY - Seamless List */}
             <div className="mt-8 space-y-12">
                <div className="flex items-center justify-between pl-2">
                   <h3 className="text-4xl font-black italic tracking-tighter uppercase text-white">Career Profile</h3>
                   <span className="text-[11px] font-black text-gray-800 uppercase tracking-[0.5em] italic">Historical_Logs</span>
                </div>

                <div className="flex flex-col">
                  {scores.map((s, i) => (
                    <div key={s.id} className="group relative py-12 border-b border-white/5 hover:bg-white/[0.02] transition-all px-8 rounded-[3rem] flex flex-col md:flex-row items-center gap-12">
                       <div className="flex items-center gap-10">
                          <div className="text-6xl font-black italic text-white/5 group-hover:text-yellow-500/20 transition-all leading-none">
                             {(scores.length - i).toString().padStart(2, '0')}
                          </div>
                          <div className="flex flex-col">
                             <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest leading-none mb-1">Block_Status</span>
                             <span className="text-xs font-black text-yellow-500 uppercase italic leading-none">VERIFIED</span>
                          </div>
                       </div>

                       <div className="flex-1 flex flex-col md:flex-row items-center justify-between w-full">
                          <div className="flex items-end gap-2 group-hover:translate-x-4 transition-transform duration-500">
                             <span className="text-[12rem] md:text-[8rem] font-black tracking-tighter italic text-white leading-none -mb-4 drop-shadow-[0_0_30px_rgba(255,255,255,0.05)]">{s.score}</span>
                             <span className="text-2xl font-black text-gray-800 uppercase mb-2 italic">PTS</span>
                          </div>

                          <div className="text-center md:text-right flex flex-col gap-3">
                             <p className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">{new Date(s.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                             <div className="flex items-center justify-center md:justify-end gap-3 text-gray-600 text-[9px] font-black uppercase tracking-[0.5em]">
                                <span>Official Registry</span>
                                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/40" />
                                <span>Network Confirmed</span>
                             </div>
                          </div>
                       </div>
                    </div>
                  ))}
                  {scores.length === 0 && (
                    <div className="py-32 text-center">
                       <p className="text-xl font-black text-gray-800 uppercase tracking-[0.8em] italic opacity-30">No active career logs detected</p>
                    </div>
                  )}
                </div>
             </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="max-w-[1600px] w-full mx-auto py-16 border-t border-white/5 mt-auto">
           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[9px] font-black text-gray-700 uppercase tracking-widest leading-none">&copy; 2026 DIGITAL HEROES • GLOBAL SYSTEM ACCESS</p>
              <div className="flex gap-10">
                 <button className="text-[9px] font-black text-gray-600 hover:text-yellow-500 transition-colors uppercase tracking-[0.2em]">Operational Status: Optimal</button>
                 <button className="text-[9px] font-black text-gray-600 hover:text-yellow-500 transition-colors uppercase tracking-[0.2em]">Network: Mainnet</button>
              </div>
           </div>
        </footer>
      </div>
    </div>
  )
}
