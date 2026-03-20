'use client'

import { Users, Trophy, PieChart, BarChart3 } from 'lucide-react'
import { calculatePrizePool } from '@/lib/draw-engine'

interface AdminStatsProps {
  stats: { users: number, draws: number }
}

export default function AdminStats({ stats }: AdminStatsProps) {
  const prizePool = calculatePrizePool(stats.users)

  const items = [
    { icon: <Users className="w-5 h-5" />, label: "Total Members", value: stats.users.toLocaleString(), trend: "+12%" },
    { icon: <Trophy className="w-5 h-5" />, label: "Est. Prize Pool", value: `$${prizePool.total.toLocaleString()}`, trend: "Growing", subtext: "Inc. Rollover" },
    { icon: <PieChart className="w-5 h-5" />, label: "5-Match Tier", value: `$${prizePool.fiveMatch.toLocaleString()}`, trend: "40%" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Draw Activity", value: stats.draws.toString(), trend: "Stable" }
  ]

  return (
    <div className="grid md:grid-cols-4 gap-8 mb-16">
      {items.map((s, i) => (
        <div key={i} className="relative overflow-hidden p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/10 group hover:border-emerald-500/30 transition-all duration-500">
          <div className="flex justify-between items-start mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              {s.icon}
            </div>
            <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">{s.trend}</span>
          </div>
          <p className="text-gray-500 text-xs font-black tracking-widest uppercase mb-1">{s.label}</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-black tracking-tighter">{s.value}</h2>
            {s.subtext && <span className="text-[8px] font-black text-emerald-500/50 uppercase tracking-tighter">{s.subtext}</span>}
          </div>
        </div>
      ))}
    </div>
  )
}
