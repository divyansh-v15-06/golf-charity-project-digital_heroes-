'use client'

interface MemberTableProps {
  members: any[]
}

export default function MemberTable({ members }: MemberTableProps) {
  return (
    <section className="glass-card p-8 bg-white/5 border-white/10">
      <h3 className="text-xl font-black uppercase tracking-widest mb-6">Member Directory</h3>
      <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <th className="px-8 py-5">Name</th>
              <th className="px-8 py-5">Role</th>
              <th className="px-8 py-5">Charity</th>
              <th className="px-8 py-5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {members.map(m => (
              <tr key={m.id} className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-5 font-bold">{m.full_name || 'New Hero'}</td>
                <td className="px-8 py-5">
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${m.role === 'admin' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-gray-500/10 text-gray-400 border-white/10'}`}>
                    {m.role}
                  </span>
                </td>
                <td className="px-8 py-5 text-gray-400">{m.charity?.name || '---'}</td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${m.subscription_status === 'active' ? 'bg-emerald-500' : 'bg-gray-600'}`} />
                    <span className="text-[10px] font-black tracking-widest uppercase">{m.subscription_status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
