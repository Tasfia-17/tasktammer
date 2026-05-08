'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Step = 'welcome' | 'demo' | 'goals'

const GOALS = [
  { id: 'radiance',    emoji: '✨', label: 'More radiance',      sub: 'Dull, tired-looking skin' },
  { id: 'dark_circle', emoji: '👁️', label: 'Reduce dark circles', sub: 'Sleep deprivation, stress' },
  { id: 'acne',        emoji: '🌿', label: 'Clearer skin',        sub: 'Hormonal breakouts' },
  { id: 'wrinkles',    emoji: '🕊️', label: 'Fewer wrinkles',      sub: 'Collagen support' },
  { id: 'redness',     emoji: '🌸', label: 'Calm redness',        sub: 'Inflammation, stress' },
  { id: 'moisture',    emoji: '💧', label: 'Better hydration',    sub: 'Dry, tight skin' },
  { id: 'texture',     emoji: '🍑', label: 'Smoother texture',    sub: 'Uneven skin surface' },
  { id: 'pores',       emoji: '🔬', label: 'Refined pores',       sub: 'Enlarged, visible pores' },
]

/* Animated food scan demo */
function FoodScanDemo() {
  const [scanY, setScanY] = useState(0)
  const [dots, setDots] = useState<{ x: number; y: number; label: string; score: number }[]>([])
  const [done, setDone] = useState(false)
  const rafRef = useRef<number | undefined>(undefined)
  const startRef = useRef<number | undefined>(undefined)

  const POINTS = [
    { x: 22, y: 18, label: 'Blueberries', score: 92 },
    { x: 65, y: 25, label: 'Salmon', score: 95 },
    { x: 40, y: 45, label: 'Avocado', score: 90 },
    { x: 75, y: 55, label: 'Spinach', score: 87 },
    { x: 25, y: 68, label: 'Sweet Potato', score: 88 },
    { x: 58, y: 75, label: 'Walnuts', score: 86 },
  ]

  useEffect(() => {
    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts
      const p = Math.min((ts - startRef.current) / 2800, 1)
      setScanY(p * 100)
      setDots(POINTS.filter(pt => pt.y <= p * 100))
      if (p < 1) rafRef.current = requestAnimationFrame(animate)
      else setDone(true)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#0a1a0e', borderRadius: 16, overflow: 'hidden' }}>
      {/* Grid */}
      <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <g key={i}>
            <line x1={i * 10} y1="0" x2={i * 10} y2="100" stroke="#5a8a6a" strokeWidth="0.4"/>
            <line x1="0" y1={i * 10} x2="100" y2={i * 10} stroke="#5a8a6a" strokeWidth="0.4"/>
          </g>
        ))}
      </svg>
      {/* Corner brackets */}
      {[[8,8,'M0 10 L0 0 L10 0'],[92,8,'M0 0 L10 0 L10 10'],[8,92,'M0 0 L0 10 L10 10'],[92,92,'M10 0 L10 10 L0 10']].map(([x,y,d],i) => (
        <svg key={i} width="14" height="14" style={{ position:'absolute', left:`${x}%`, top:`${y}%`, transform:'translate(-50%,-50%)' }} viewBox="0 0 10 10">
          <path d={d as string} stroke="#5a8a6a" strokeWidth="1.5" fill="none"/>
        </svg>
      ))}
      {/* Fridge emoji */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, opacity: 0.15 }}>🧊</div>
      {/* Scan ray */}
      {!done && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: `${scanY}%`, height: 2, background: 'linear-gradient(90deg, transparent, #5a8a6a, #a8d5b5, #5a8a6a, transparent)', boxShadow: '0 0 16px rgba(90,138,106,0.8)', transition: 'top 0.016s linear' }}>
          <div style={{ position: 'absolute', inset: '-12px 0', background: 'linear-gradient(180deg, transparent, rgba(90,138,106,0.1), transparent)' }} />
        </div>
      )}
      {/* Food dots */}
      {dots.map((d, i) => (
        <div key={i} style={{ position: 'absolute', left: `${d.x}%`, top: `${d.y}%`, transform: 'translate(-50%,-50%)', animation: 'dotPop 0.3s cubic-bezier(0.19,1,0.22,1) both' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#a8d5b5', boxShadow: '0 0 10px rgba(168,213,181,0.8)' }} />
          <div style={{ position: 'absolute', left: 12, top: -6, whiteSpace: 'nowrap', fontSize: 9, fontWeight: 600, color: '#a8d5b5', background: 'rgba(10,26,14,0.9)', padding: '2px 7px', borderRadius: 4, border: '1px solid rgba(90,138,106,0.3)' }}>
            {d.label} · {d.score}
          </div>
        </div>
      ))}
      {done && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#86efac', letterSpacing: '0.1em' }}>KITCHEN SCAN COMPLETE</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 260 }}>
            {['Score 92', 'Score 95', 'Score 90', 'Score 87'].map(t => (
              <div key={t} style={{ fontSize: 10, background: 'rgba(90,138,106,0.25)', border: '1px solid rgba(168,213,181,0.3)', color: '#a8d5b5', padding: '3px 8px', borderRadius: 4, fontWeight: 600 }}>{t}</div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Kitchen skin score: 89/100</div>
        </div>
      )}
    </div>
  )
}

/* Skin simulation wipe demo */
function SimDemo() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setProgress(p => { if (p >= 100) { setDone(true); clearInterval(t); return 100 } return p + 1.2 }), 30)
    return () => clearInterval(t)
  }, [])
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#0a1a0e', borderRadius: 16, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 48 }}>😴</div>
        <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>BEFORE</div>
      </div>
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - progress}% 0 0)` }}>
        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#0a1a0e,#1a3a22)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 48 }}>🌟</div>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#a8d5b5', letterSpacing: '0.1em' }}>AFTER 4 WEEKS</div>
        </div>
      </div>
      {!done && <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${progress}%`, width: 2, background: 'linear-gradient(180deg,transparent,#5a8a6a,#a8d5b5,transparent)', boxShadow: '0 0 12px rgba(90,138,106,0.8)' }} />}
      <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
        <div style={{ height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 99 }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#5a8a6a,#a8d5b5)', borderRadius: 99 }} />
        </div>
        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', marginTop: 6, fontWeight: 600, letterSpacing: '0.08em' }}>
          {done ? 'SKIN SIMULATION COMPLETE' : 'PERFECT CORP AI RENDERING...'}
        </div>
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>('welcome')
  const [demoTab, setDemoTab] = useState<'scan' | 'sim'>('scan')
  const [selected, setSelected] = useState<string[]>([])
  const router = useRouter()
  const toggle = (id: string) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])

  return (
    <div style={{ minHeight: '100vh', fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* STEP 1: Welcome */}
      {step === 'welcome' && (
        <div style={{
          minHeight: '100vh', display: 'flex', flexDirection: 'column',
          background: `
            radial-gradient(circle at 70% 30%, rgba(90,138,106,0.45) 0, transparent 50%),
            radial-gradient(circle at 15% 75%, rgba(232,96,58,0.35) 0, transparent 50%),
            radial-gradient(circle at 85% 80%, rgba(212,180,100,0.25) 0, transparent 50%),
            #0a1a0e
          `,
        }}>
          <div style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20 }}>🍃</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>MomGlow Kitchen</span>
            </div>
            <Link href="/dashboard" style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Skip →</Link>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
            <div style={{ maxWidth: 580, width: '100%', textAlign: 'center' }} className="anim-down">
              {/* Step dots */}
              <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 48 }}>
                {['welcome','demo','goals'].map(s => (
                  <div key={s} style={{ height: 4, width: s === step ? 28 : 8, borderRadius: 99, background: s === step ? '#a8d5b5' : 'rgba(255,255,255,0.15)', transition: 'all 0.3s ease' }} />
                ))}
              </div>

              <div style={{ fontSize: 56, marginBottom: 20, animation: 'float 3s ease-in-out infinite' }}>🍃</div>

              <h1 style={{ fontSize: 'clamp(36px,6vw,60px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-1.4px', color: 'white', marginBottom: 20 }}>
                Your fridge is already<br />your skincare routine.
              </h1>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: 40, maxWidth: 440, margin: '0 auto 40px' }}>
                Scan your kitchen. See your face after eating what you already have. No new products. No new budget.
              </p>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
                {['Kitchen Scanner', 'Skin Simulation', 'Skin Analysis', 'Meal Planner', 'Weekly Tracker'].map(f => (
                  <div key={f} className="glass-pill" style={{ fontSize: 12, fontWeight: 500, padding: '5px 14px', color: 'rgba(255,255,255,0.8)' }}>{f}</div>
                ))}
              </div>

              <button onClick={() => setStep('demo')}
                style={{ background: 'white', color: '#1e1c1a', fontSize: 16, fontWeight: 600, padding: '14px 36px', borderRadius: 10, border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'rgba(90,138,106,0.5) 0 0 0 2px inset' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}>
                See it in action →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Demo */}
      {step === 'demo' && (
        <div style={{
          minHeight: '100vh', display: 'flex', flexDirection: 'column',
          background: `
            radial-gradient(circle at 25% 35%, rgba(90,138,106,0.3) 0, transparent 50%),
            radial-gradient(circle at 80% 65%, rgba(168,213,181,0.15) 0, transparent 50%),
            #0a1a0e
          `,
        }}>
          <div style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20 }}>🍃</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>MomGlow Kitchen</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['welcome','demo','goals'].map(s => (
                <div key={s} style={{ height: 4, width: s === step ? 28 : 8, borderRadius: 99, background: s === step ? '#a8d5b5' : 'rgba(255,255,255,0.15)', transition: 'all 0.3s ease' }} />
              ))}
            </div>
            <Link href="/dashboard" style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Skip →</Link>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
            <div style={{ maxWidth: 780, width: '100%' }} className="anim-up">
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.8px', color: 'white', marginBottom: 8 }}>Watch the AI work</h2>
                <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)' }}>From fridge scan to face simulation in seconds</p>
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
                {[{ id: 'scan', label: '📸 Kitchen Scan' }, { id: 'sim', label: '✨ Skin Simulation' }].map(t => (
                  <button key={t.id} onClick={() => setDemoTab(t.id as any)}
                    style={{ padding: '8px 20px', borderRadius: 999, fontSize: 14, fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: demoTab === t.id ? '#a8d5b5' : 'rgba(255,255,255,0.08)', color: demoTab === t.id ? '#0a1a0e' : 'rgba(255,255,255,0.6)', fontFamily: 'inherit' }}>
                    {t.label}
                  </button>
                ))}
              </div>

              <div style={{ height: 280, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 28 }}>
                {demoTab === 'scan' ? <FoodScanDemo key="scan" /> : <SimDemo key="sim" />}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 32 }}>
                {[
                  { v: '20', l: 'Skin foods', s: 'in our database' },
                  { v: '10', l: 'Skin concerns', s: 'tracked by AI' },
                  { v: '4wk', l: 'Simulation', s: 'shows real results' },
                ].map(s => (
                  <div key={s.v} className="glass-card" style={{ padding: '16px', textAlign: 'center' }}>
                    <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.6px', color: 'white' }}>{s.v}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{s.l}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{s.s}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                <button onClick={() => setStep('welcome')} style={{ padding: '10px 20px', borderRadius: 8, fontSize: 14, fontWeight: 500, border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: 'inherit' }}>← Back</button>
                <button onClick={() => setStep('goals')} style={{ padding: '10px 32px', borderRadius: 8, fontSize: 14, fontWeight: 600, border: 'none', background: 'white', color: '#0a1a0e', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = 'rgba(90,138,106,0.5) 0 0 0 2px inset' }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}>
                  Set my skin goals →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Goals */}
      {step === 'goals' && (
        <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--mist)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>🍃</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--charcoal)', letterSpacing: '-0.3px' }}>MomGlow Kitchen</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['welcome','demo','goals'].map(s => (
                <div key={s} style={{ height: 4, width: s === step ? 28 : 8, borderRadius: 99, background: s === step ? 'var(--coral)' : 'var(--mist)', transition: 'all 0.3s ease' }} />
              ))}
            </div>
            <Link href="/dashboard" style={{ fontSize: 13, color: 'var(--slate)', textDecoration: 'none' }}>Skip →</Link>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
            <div style={{ maxWidth: 560, width: '100%' }} className="anim-up">
              <div style={{ marginBottom: 32 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--coral)', letterSpacing: '0.1em', marginBottom: 8 }}>STEP 03 OF 03</p>
                <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.8px', color: 'var(--charcoal)', marginBottom: 8 }}>What are your skin goals?</h2>
                <p style={{ fontSize: 15, color: 'var(--slate)' }}>We'll prioritize foods and track the concerns that matter most to you.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
                {GOALS.map(g => {
                  const on = selected.includes(g.id)
                  return (
                    <button key={g.id} onClick={() => toggle(g.id)} aria-pressed={on}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 16px', borderRadius: 12, cursor: 'pointer', textAlign: 'left', border: on ? '1.5px solid var(--coral)' : '1.5px solid var(--mist)', background: on ? 'rgba(232,96,58,0.04)' : 'white', transition: 'all 0.15s ease', fontFamily: 'inherit' }}>
                      <div style={{ width: 16, height: 16, borderRadius: 4, border: on ? 'none' : '1.5px solid var(--sand)', background: on ? 'var(--coral)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2, transition: 'all 0.15s' }}>
                        {on && <svg width="9" height="7" viewBox="0 0 9 7" fill="none"><path d="M1 3.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: on ? 'var(--coral)' : 'var(--charcoal)', lineHeight: 1.3 }}>{g.emoji} {g.label}</div>
                        <div style={{ fontSize: 11, color: 'var(--slate)', marginTop: 2 }}>{g.sub}</div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {selected.length > 0 && (
                <div style={{ background: 'rgba(232,96,58,0.06)', border: '1px solid rgba(232,96,58,0.2)', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: 'var(--coral)', fontWeight: 500 }}>
                  {selected.length} skin goal{selected.length > 1 ? 's' : ''} selected — we'll track these in your weekly reports
                </div>
              )}

              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setStep('demo')} style={{ padding: '10px 20px', borderRadius: 8, fontSize: 14, fontWeight: 500, border: '1px solid var(--mist)', background: 'transparent', color: 'var(--slate)', cursor: 'pointer', fontFamily: 'inherit' }}>← Back</button>
                <button onClick={() => { localStorage.setItem('mg_goals', JSON.stringify(selected)); router.push('/dashboard') }}
                  style={{ flex: 1, padding: '12px 0', borderRadius: 8, fontSize: 14, fontWeight: 600, border: 'none', background: selected.length > 0 ? 'var(--coral)' : 'var(--mist)', color: selected.length > 0 ? 'white' : 'var(--slate)', cursor: selected.length > 0 ? 'pointer' : 'not-allowed', fontFamily: 'inherit', transition: 'all 0.2s' }}>
                  {selected.length === 0 ? 'Select at least one goal' : 'Go to my dashboard →'}
                </button>
              </div>
              <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--slate)', marginTop: 12 }}>
                Or <Link href="/dashboard" style={{ color: 'var(--coral)', fontWeight: 600, textDecoration: 'none' }}>skip to dashboard</Link>
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        @keyframes dotPop { from { transform:translate(-50%,-50%) scale(0); opacity:0; } to { transform:translate(-50%,-50%) scale(1); opacity:1; } }
      `}</style>
    </div>
  )
}
