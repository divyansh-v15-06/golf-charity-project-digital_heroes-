'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Shield, Users, Trophy, BarChart3, Settings, PieChart } from 'lucide-react'
import { calculatePrizePool, findWinners } from '@/lib/draw-engine'
import { useRouter } from 'next/navigation'
import AdminStats from '@/components/admin/AdminStats'
import DrawManager from '@/components/admin/DrawManager'
import WinnerList from '@/components/admin/WinnerList'
import MemberTable from '@/components/admin/MemberTable'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, prizePool: 0, draws: 0 })
  const [pendingWinners, setPendingWinners] = useState<any[]>([])
  const [pastDraws, setPastDraws] = useState<any[]>([])
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [processing, setProcessing] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const initAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth')
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'admin') {
        router.push('/dashboard')
        return
      }

      setAuthorized(true)

      // Fetch all members
      const { data: profiles } = await supabase
        .from('profiles')
        .select('*, charity:charities(name)')
      if (profiles) setMembers(profiles)
      

      // Fetch pending winners
      const { data: winners } = await supabase
        .from('winners')
        .select('*, profile:profiles(full_name)')
        .eq('verification_status', 'pending')
      if (winners) setPendingWinners(winners)

      // Fetch past draws
      const { data: draws } = await supabase
        .from('draws')
        .select('*')
        .order('draw_date', { ascending: false })
      if (draws) setPastDraws(draws)

      setStats({
        users: profiles?.length || 0,
        prizePool: (profiles?.length || 0) * 30 * 0.5,
        draws: draws?.length || 0
      })

      setLoading(false)
    }
    initAdmin()
  }, [supabase, router])

  const handleGenerateDraw = async (overrideAmount?: number) => {
    setProcessing(true)
    
    // 1. Generate 5 winning numbers (Range 1-10 for testing)
    const winningNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 10) + 1)
    const prizePoolData = calculatePrizePool(stats.users, 30, overrideAmount)
    
    // 2. Create the draw record
    const { data: draw, error: dError } = await supabase
      .from('draws')
      .insert({
        winning_numbers: winningNumbers,
        total_prize_pool: prizePoolData.total,
        status: 'published'
      })
      .select()
      .single()

    if (dError) {
      console.error("Draw Error:", dError)
      alert("Error creating draw: " + dError.message)
      setProcessing(false)
      return
    }

    // 3. Fetch all scores ordered by newest first
    const { data: allScores, error: sError } = await supabase
      .from('scores')
      .select('*')
      .order('created_at', { ascending: false })

    if (sError) {
      console.error("Score Fetch Error:", sError)
      alert("Error fetching scores: " + sError.message)
      setProcessing(false)
      return
    }

    const userScoreMap: Record<string, number[]> = {}
    allScores?.forEach(s => {
      if (!userScoreMap[s.user_id]) userScoreMap[s.user_id] = []
      if (userScoreMap[s.user_id].length < 5) userScoreMap[s.user_id].push(s.score)
    })

    const participants = Object.entries(userScoreMap).map(([userId, scores]) => ({ userId, scores }))
    
    // 4. Find winners
    const winners = findWinners(winningNumbers, participants)
    
    // 5. Insert winners into DB
    if (winners.length > 0) {
      const winnerInserts = winners.map(w => ({
        draw_id: draw.id,
        user_id: w.userId,
        match_type: w.matches,
        prize_amount: w.matches === 5 ? prizePoolData.fiveMatch : 
                      w.matches === 4 ? prizePoolData.fourMatch : 
                      prizePoolData.threeMatch,
        verification_status: 'pending'
      }))

      const { error: wError } = await supabase.from('winners').insert(winnerInserts)
      if (wError) console.error("Error inserting winners:", wError)
    }

    // Success Summary
    const msg = `
      DRAW COMPLETED!
      Winning Numbers: ${winningNumbers.join(', ')}
      Users Analyzed: ${participants.length}
      Winners Found: ${winners.length}
      Total Pool: $${prizePoolData.total.toLocaleString()}
    `
    alert(msg)
    window.location.reload()
  }

  const handleVerifyWinner = async (winnerId: string, status: 'approved' | 'rejected') => {
    const { error } = await supabase
      .from('winners')
      .update({ verification_status: status })
      .eq('id', winnerId)
    
    if (error) {
      alert("Update failed: " + error.message)
    } else {
      setPendingWinners(prev => prev.filter(w => w.id !== winnerId))
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) return <div className="min-h-screen bg-[#0a0f14] flex items-center justify-center text-white font-black tracking-widest animate-pulse">VERIFYING ACCESS...</div>
  if (!authorized) return null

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
      <div className="fixed top-[-5%] left-[-5%] w-[40%] h-[40%] bg-yellow-400/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-rose-500/5 blur-[100px] rounded-full pointer-events-none" />

      {/* INTERACTION LAYER */}
      <div className="relative z-20 min-h-screen p-6 md:p-8 flex flex-col gap-10">
        
        {/* Floating Admin Nav - High Visibility */}
        <header className="max-w-[1700px] w-full mx-auto flex justify-between items-center py-5 px-10 rounded-[2.5rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-6 group">
            <div className="w-14 h-14 rounded-2xl bg-yellow-500 flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.3)]">
              <Shield className="w-7 h-7 text-black" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter uppercase italic text-white leading-none">SYSTEM<span className="text-yellow-500">_COMMAND</span></h1>
              <div className="flex items-center gap-2 mt-1">
                 <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                 <span className="text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase">ENCRYPTED SECTOR</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
             <div className="hidden xl:flex gap-8">
                <button className="text-[10px] font-black text-gray-600 hover:text-white uppercase tracking-[0.3em] transition-colors">HEALTH</button>
                <button className="text-[10px] font-black text-gray-600 hover:text-white uppercase tracking-[0.3em] transition-colors">TRAFFIC</button>
                <button className="text-[10px] font-black text-gray-600 hover:text-white uppercase tracking-[0.3em] transition-colors">SECURE_LOGS</button>
             </div>
             <div className="h-10 w-[1px] bg-white/10" />
             <div className="flex gap-4">
               <button 
                  onClick={() => router.push('/dashboard')} 
                  className="px-8 py-3 bg-white hover:bg-yellow-500 text-black text-[10px] font-black tracking-widest uppercase rounded-xl transition-all shadow-lg"
               >
                  PLAYER VIEW
               </button>
               <button 
                  onClick={handleLogout} 
                  className="px-8 py-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-black tracking-widest uppercase rounded-xl hover:bg-rose-500 hover:text-white transition-all"
               >
                  SECURE DISSOCIATION
               </button>
             </div>
          </div>
        </header>

         <main className="max-w-[1700px] w-full mx-auto space-y-16">
            {/* Section 1: Core Engine Metrics (Technical Splash) */}
            <div className="relative border-b border-white/5 pb-16">
               <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-10">
                  <div className="relative">
                     <div className="absolute top-0 left-0 w-1 h-24 bg-yellow-500 blur-[1px]" />
                     <div className="pl-10">
                        <span className="inline-block px-4 py-1 bg-yellow-500/10 border-l border-yellow-500 text-yellow-500 text-[10px] font-black tracking-[0.6em] uppercase mb-6 italic">NETWORK_HUB_01</span>
                        <h2 className="text-7xl md:text-[10rem] font-black tracking-tighter uppercase italic text-white leading-[0.8]">CORE <br /><span className="text-yellow-500">ENGINE.</span></h2>
                     </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2 px-4 border-r border-white/10 pr-10 hover:border-yellow-500/50 transition-colors">
                     <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-2 italic">Sector: Alpha_Node</p>
                     <p className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">ID_TRANS_2026</p>
                     <div className="h-4 w-1 bg-yellow-500 mt-4" />
                  </div>
               </div>
               
               <div className="py-8 relative group">
                  <div className="absolute inset-0 bg-white/[0.01] pointer-events-none group-hover:bg-yellow-500/[0.01] transition-colors" />
                  <div className="absolute top-0 left-0 w-4 h-[1px] bg-yellow-500/50" />
                  <div className="absolute bottom-0 right-0 w-4 h-[1px] bg-yellow-500/50" />
                  <AdminStats stats={stats} />
               </div>
            </div>

            {/* Section 2: Operational Control & Data Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
               
               {/* Left Column: Strategic Logic */}
               <div className="lg:col-span-8 flex flex-col gap-12">
                  
                  {/* Sequence Protocol - Defined Layout */}
                  <div className="space-y-10 p-1 border-white/5 bg-white/[0.01] rounded-[2.5rem] relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-yellow-500/30" />
                     <div className="p-8">
                        <div className="flex items-center gap-8 mb-10">
                           <div className="h-[1px] w-12 bg-yellow-500/50" />
                           <h3 className="text-3xl font-black italic tracking-tighter uppercase text-white">Sequence Protocol</h3>
                           <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                        </div>
                        <div className="relative">
                           <DrawManager 
                             draws={pastDraws} 
                             onGenerate={handleGenerateDraw} 
                             processing={processing} 
                           />
                        </div>
                     </div>
                  </div>

                  {/* Validation Pipeline - High Density Container */}
                  <div className="space-y-10 p-1 border-white/5 bg-white/[0.01] rounded-[2.5rem] relative overflow-hidden">
                     <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-rose-500/20" />
                     <div className="p-8">
                        <div className="flex items-center gap-8 mb-10">
                           <div className="h-[1px] w-12 bg-rose-500/50" />
                           <h3 className="text-3xl font-black italic tracking-tighter uppercase text-rose-500">Validation Pipeline</h3>
                           <div className="h-[1px] flex-1 bg-gradient-to-r from-rose-500/20 to-transparent" />
                        </div>
                        <div className="relative">
                           <WinnerList 
                             winners={pendingWinners} 
                             onVerify={handleVerifyWinner} 
                           />
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right Column: Global Registry */}
               <div className="lg:col-span-4 flex flex-col gap-16">
                  <div className="space-y-10">
                     <div className="flex items-center gap-6">
                        <h3 className="text-4xl font-black italic tracking-tighter uppercase text-gray-600">Registry</h3>
                        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/5 to-transparent" />
                     </div>
                     <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 to-transparent blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                        <div className="relative bg-[#06080a] border border-white/5 rounded-[3rem] overflow-hidden">
                           <div className="px-12 py-8 border-b border-white/5 italic font-black text-[12px] uppercase text-gray-500 tracking-[0.5em] flex justify-between items-center bg-white/[0.01]">
                              <span>IDENTITY_MATRIX</span>
                              <div className="flex gap-2">
                                 <div className="w-1 h-3 bg-yellow-500/20" />
                                 <div className="w-1 h-3 bg-yellow-500/50" />
                                 <div className="w-1 h-3 bg-yellow-500" />
                              </div>
                           </div>
                           <div className="p-4">
                              <MemberTable members={members} />
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* System Health Strip */}
                  <div className="relative p-10 border-t-2 border-yellow-500/50 space-y-8 bg-white/[0.01] rounded-b-[3rem]">
                     <div className="flex items-center justify-between">
                        <h4 className="text-[10px] font-black uppercase text-gray-600 tracking-[0.6em]">Live_Diagnostics</h4>
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                     </div>
                     <div className="grid grid-cols-1 gap-4">
                        <div className="flex justify-between items-center p-6 border-b border-white/5 group hover:bg-white/[0.02] transition-all">
                           <span className="text-[9px] font-black text-gray-700 uppercase tracking-widest">Database Node</span>
                           <span className="text-xs font-black text-yellow-500 italic tracking-tighter">ENCRYPTED_99.9%</span>
                        </div>
                        <div className="flex justify-between items-center p-6 border-b border-white/5 group hover:bg-white/[0.02] transition-all">
                           <span className="text-[9px] font-black text-gray-700 uppercase tracking-widest">Latency Pulse</span>
                           <span className="text-xs font-black text-yellow-500 italic tracking-tighter">0.12 MICROSEC</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </main>

        <footer className="max-w-[1700px] w-full mx-auto py-16 border-t border-white/5 mt-auto">
           <div className="flex flex-col md:flex-row justify-between items-center gap-10">
              <p className="text-[10px] font-black text-gray-800 uppercase tracking-widest leading-none italic">&copy; 2026 DIGITAL HEROES • ADVANCED ADMIN SECTOR • ACCESS_AUTH_LVL_5</p>
              <div className="flex gap-12">
                 <button className="text-[10px] font-black text-gray-700 hover:text-yellow-500 transition-colors uppercase tracking-[0.3em]">Protocol: V8.2.1</button>
                 <button className="text-[10px] font-black text-gray-700 hover:text-yellow-500 transition-colors uppercase tracking-[0.3em]">Status: Nominal</button>
              </div>
           </div>
        </footer>
      </div>
    </div>
  )
}
