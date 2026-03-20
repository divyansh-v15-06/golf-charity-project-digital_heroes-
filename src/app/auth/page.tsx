'use client'

import { useEffect, useState } from 'react'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { createClient } from '@/lib/supabase/client'
import { Trophy, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const [mounted, setMounted] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    
    // Proactive redirect on session change
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && event === 'SIGNED_IN') {
        router.push('/dashboard')
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, router])

  if (!mounted) return (
    <div className="min-h-screen bg-[#0a0f14] flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#06080a] text-white relative overflow-hidden selection:bg-yellow-500/30 font-sans">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="/images/golf-bg.png"
          className="w-full h-full object-cover opacity-20 mix-blend-screen scale-110 blur-[1px]"
          alt="Golf"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06080a] via-transparent to-[#06080a] opacity-95" />
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-16 relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-yellow-500/5 blur-[50px] rounded-full" />
            <div className="w-16 h-16 rounded-2xl bg-yellow-500 flex items-center justify-center mx-auto mb-10 shadow-[0_0_40px_rgba(251,191,36,0.3)]">
              <Trophy className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 uppercase italic">HEROES<span className="text-yellow-500">.ID</span></h1>
            <p className="text-gray-600 font-black tracking-[0.4em] uppercase text-[10px] italic">"Join the Elite. Propel the Mission."</p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 to-transparent blur-xl opacity-25" />
            <div className="relative p-10 bg-white/[0.01] border-l-2 border-yellow-500 backdrop-blur-3xl rounded-r-3xl overflow-hidden">
              <Auth
                supabaseClient={supabase}
                appearance={{
                  theme: ThemeSupa,
                  variables: {
                    default: {
                      colors: {
                        brand: '#fbbf24',
                        brandAccent: '#f59e0b',
                        inputBackground: 'rgba(255,255,255,0.01)',
                        inputText: 'white',
                        inputBorder: 'rgba(255,255,255,0.05)',
                        inputPlaceholder: 'rgba(255,255,255,0.3)',
                      },
                    },
                  },
                }}
                theme="dark"
                providers={['github', 'google']}
                redirectTo={`${typeof window !== 'undefined' ? window.location.origin : ''}/dashboard`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
