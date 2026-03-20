import Link from 'next/link'
import { Trophy, Heart, TrendingUp, ArrowRight } from 'lucide-react'

export default function LandingPage() {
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

      {/* Organic Light Orbs - Yellow/Red visibility */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-yellow-400/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* INTERACTION LAYER */}
      <div className="relative z-20 min-h-screen p-6 md:p-8 flex flex-col gap-12">
        {/* Floating Minimal Nav - Standard Elite Style */}
        <nav className="max-w-[1600px] w-full mx-auto flex justify-between items-center py-4 px-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-3xl shadow-xl">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-yellow-500 flex items-center justify-center shadow-[0_0_20px_rgba(251,191,36,0.2)] group-hover:rotate-12 transition-transform">
              <Trophy className="w-5 h-5 text-black" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic text-white leading-none">HEROES<span className="text-yellow-500">.ID</span></span>
          </div>
          <div className="flex items-center gap-8">
            <Link href="/charities" className="text-[10px] font-black tracking-[0.2em] text-gray-500 hover:text-white uppercase transition-all">MISSIONS</Link>
            <div className="h-8 w-[1px] bg-white/10" />
            <Link href="/auth" className="px-8 py-3 bg-yellow-500 hover:bg-white text-black text-[10px] font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-lg active:scale-95">
               JOIN THE CLUB
            </Link>
          </div>
        </nav>

        {/* Hero Section - Anchored Design */}
        <header className="max-w-7xl mx-auto flex flex-col items-center text-center py-20 relative">
           <div className="relative border-x border-white/5 px-12 md:px-24">
              <div className="absolute top-0 left-[-1px] w-4 h-4 border-t-2 border-l-2 border-yellow-500/50" />
              <div className="absolute bottom-0 right-[-1px] w-4 h-4 border-b-2 border-r-2 border-white/10" />
              
              <span className="inline-block px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-black tracking-[0.5em] uppercase rounded-full mb-10 italic">SYSTEM_INIT_LEVEL_1</span>
              
              <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase italic leading-[0.8] mb-12 text-white">
                PLAY THE <br />
                <span className="text-yellow-500 italic drop-shadow-[0_0_50px_rgba(251,191,36,0.2)]">LEGEND.</span>
              </h1>
              
              <p className="text-gray-500 text-lg md:text-2xl max-w-2xl mx-auto mb-20 font-medium italic leading-tight opacity-70">
                Transform your local rounds into global humanitarian dividends. The platform where elite performance meets collective impact.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pb-12">
                <Link href="/auth" className="group px-12 py-7 bg-white hover:bg-yellow-500 text-black font-black rounded-2xl transition-all hover:scale-105 shadow-2xl flex items-center gap-4 text-xs uppercase tracking-[0.3em]">
                   <span>ENTER SECTOR</span>
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-3 transition-transform" />
                </Link>
                <Link href="/charities" className="px-10 py-6 rounded-2xl border border-white/10 text-gray-500 hover:text-white hover:bg-white/5 transition-all text-[10px] font-black uppercase tracking-[0.4em]">
                    MISSION_MAP.01
                </Link>
              </div>
           </div>
        </header>

        {/* Seamless Features Logic - Increased Density */}
        <section className="max-w-[1600px] w-full mx-auto py-20 border-y border-white/5 relative">
           <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative px-8">
              {[
                { 
                  icon: <TrendingUp className="w-12 h-12 text-yellow-500" />, 
                  title: "Score Verification", 
                  desc: "Automated Stableford audit system ensuring your handicap and tournament entries remain valid across the network.",
                  badge: "A.01"
                },
                { 
                  icon: <Trophy className="w-12 h-12 text-rose-500" />, 
                  title: "Championship Draw", 
                  desc: "Match the official tournament sequence to claim the monthly jackpot pool. Transparency, high-stakes, real rewards.",
                  badge: "A.02"
                },
                { 
                  icon: <Heart className="w-12 h-12 text-white" />, 
                  title: "Global Mission", 
                  desc: "A direct 10% dividend from every contribution fuels verified humanitarian missions chosen by you.",
                  badge: "A.03"
                }
              ].map((f, i) => (
                <div key={i} className="group relative p-10 border border-white/5 hover:bg-white/[0.02] transition-all duration-500 rounded-2xl overflow-hidden">
                   <div className="absolute top-0 right-0 w-2 h-full bg-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                   <div className="flex items-center justify-between mb-10">
                      <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center transition-all group-hover:bg-yellow-500/10">
                         {f.icon}
                      </div>
                      <span className="text-[9px] font-black text-gray-700 uppercase tracking-[0.6em] italic">{f.badge}</span>
                   </div>
                   <div>
                      <h3 className="text-3xl font-black mb-6 tracking-tighter uppercase italic group-hover:text-yellow-500 transition-colors leading-none">{f.title}</h3>
                      <p className="text-gray-500 text-xs font-medium italic leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity max-w-sm">{f.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Partner Sector - Dense */}
        <section className="max-w-[1600px] w-full mx-auto py-16 border-y border-white/5 text-center">
           <span className="inline-block text-[10px] font-black tracking-[0.4em] text-gray-800 uppercase mb-8">VERIFIED GLOBAL PARTNERS</span>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <span className="text-3xl font-black italic tracking-tighter uppercase">UNICEF</span>
              <span className="text-3xl font-black italic tracking-tighter uppercase">RED CIRCLE</span>
              <span className="text-3xl font-black italic tracking-tighter uppercase">WWF-INT</span>
              <span className="text-3xl font-black italic tracking-tighter uppercase">GLOBAL OPEN</span>
           </div>
        </section>

        {/* Standard Footer */}
        <footer className="max-w-[1600px] w-full mx-auto py-12 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-500 flex items-center justify-center text-black">
                 <Trophy className="w-4 h-4" />
              </div>
              <span className="text-lg font-black tracking-tighter uppercase italic text-gray-500">HEROES<span className="text-yellow-500">.ID</span></span>
           </div>
           <p className="text-[9px] font-black text-gray-800 uppercase tracking-widest leading-none">&copy; 2026 DIGITAL HEROES • PREMIUM SYSTEM ARCHITECTURE</p>
           <div className="flex gap-10">
              <button className="text-[9px] font-black text-gray-700 hover:text-yellow-500 transition-colors uppercase tracking-widest">Privacy</button>
              <button className="text-[9px] font-black text-gray-700 hover:text-yellow-500 transition-colors uppercase tracking-widest">Terms</button>
           </div>
        </footer>
      </div>
    </div>
  )
}
