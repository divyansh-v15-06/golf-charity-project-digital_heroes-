'use client'

import { useState } from 'react'

interface DrawManagerProps {
  draws: any[]
  onGenerate: (overrideAmount?: number) => Promise<void>
  processing: boolean
}

export default function DrawManager({ draws, onGenerate, processing }: DrawManagerProps) {
  const [overridePool, setOverridePool] = useState<string>('')

  const handleGenerate = () => {
    const amount = overridePool ? parseFloat(overridePool) : undefined
    onGenerate(amount)
  }

  return (
    <section className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="flex-1 max-w-md">
          <div className="flex items-center justify-between mb-4">
            <label className="text-[10px] font-black tracking-[0.4em] text-gray-700 uppercase italic">POOL_OVERRIDE_VAL</label>
            <span className="text-[9px] font-black text-yellow-500/50 uppercase tracking-widest leading-none">OPTIONAL</span>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <span className="text-yellow-500 font-black italic">$</span>
            </div>
            <input 
              type="number"
              placeholder="AUTO_GENERATE..."
              value={overridePool}
              onChange={(e) => setOverridePool(e.target.value)}
              className="w-full bg-white/[0.01] border border-white/10 rounded-2xl py-6 pl-12 pr-8 text-2xl font-black italic tracking-tighter text-white placeholder:text-white/20 focus:outline-none focus:border-yellow-500/50 focus:bg-white/[0.03] transition-all"
            />
          </div>
        </div>
        
        <button 
          onClick={handleGenerate}
          disabled={processing}
          className="px-12 py-7 bg-yellow-500 hover:bg-white text-black font-black rounded-2xl text-[10px] uppercase tracking-[0.4em] transition-all shadow-[0_0_30px_rgba(251,191,36,0.2)] disabled:opacity-50 active:scale-95 flex items-center gap-4"
        >
          {processing ? 'EXECUTING_PROTOCOL...' : 'EXECUTE_DRAW_SEQUENCE'}
        </button>
      </div>

      <div className="relative border border-white/5 rounded-[3rem] overflow-hidden bg-white/[0.01] backdrop-blur-3xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] italic">EVENT_DATE</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] italic">POOL_VAL</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] italic">WIN_SEQUENCE</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] italic text-right">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {draws.map(d => (
              <tr key={d.id} className="group hover:bg-white/[0.02] transition-colors">
                <td className="px-10 py-8">
                   <div className="flex flex-col">
                      <span className="text-xl font-black italic text-white tracking-tighter line-clamp-1">
                        {new Date(d.draw_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="text-[9px] font-black text-gray-800 uppercase tracking-widest mt-1">Registry_Verified</span>
                   </div>
                </td>
                <td className="px-10 py-8">
                   <span className="text-2xl font-black text-yellow-500 italic tracking-tighter line-clamp-1">
                     ${parseFloat(d.total_prize_pool).toLocaleString()}
                   </span>
                </td>
                <td className="px-10 py-8">
                  <div className="flex gap-2">
                    {d.winning_numbers?.map((n: number, i: number) => (
                      <div key={i} className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-xs font-black italic text-white group-hover:border-yellow-500/30 transition-colors">
                        {n}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-10 py-8 text-right">
                  <span className="px-4 py-1.5 bg-yellow-500/10 text-yellow-500 text-[10px] font-black uppercase tracking-widest border border-yellow-500/20 rounded-full">
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
            {draws.length === 0 && (
              <tr>
                <td className="px-10 py-32 text-center" colSpan={4}>
                   <p className="text-xl font-black text-gray-800 uppercase tracking-[0.8em] italic opacity-30">NO_SEQUENCE_HISTORY_DETECTED</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
