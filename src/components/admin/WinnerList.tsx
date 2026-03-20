'use client'

interface WinnerListProps {
  winners: any[]
  onVerify: (id: string, status: 'approved' | 'rejected') => Promise<void>
}

export default function WinnerList({ winners, onVerify }: WinnerListProps) {
  return (
    <section className="glass-card p-8 bg-white/5 border-white/10 mb-12">
      <h3 className="text-xl font-black uppercase tracking-widest mb-6">Winner Verification</h3>
      <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <th className="px-8 py-5">Member</th>
              <th className="px-8 py-5">Matches</th>
              <th className="px-8 py-5">Prize</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {winners.map(w => (
              <tr key={w.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-5">
                  <p className="font-bold">{w.profile?.full_name || 'Anonymous'}</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">ID: {w.user_id.slice(0, 8)}</p>
                </td>
                <td className="px-8 py-5 font-black text-orange-400">{w.match_type} MATCHES</td>
                <td className="px-8 py-5 font-black">${parseFloat(w.prize_amount).toLocaleString()}</td>
                <td className="px-8 py-5">
                  {w.proof_url ? (
                    <a href={w.proof_url} target="_blank" className="text-emerald-400 underline font-black text-[10px] tracking-widest uppercase">View Proof</a>
                  ) : (
                    <span className="text-gray-600 font-black text-[10px] tracking-widest uppercase italic">No Proof</span>
                  )}
                </td>
                <td className="px-8 py-5">
                   <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onVerify(w.id, 'approved')}
                        className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-black transition-all"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => onVerify(w.id, 'rejected')}
                        className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-black transition-all"
                      >
                        Reject
                      </button>
                   </div>
                </td>
              </tr>
            ))}
            {winners.length === 0 && (
              <tr>
                <td className="px-8 py-20 text-center text-gray-500 font-medium italic" colSpan={4}>
                  No winners awaiting verification.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
