'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

type Tab = 'home' | 'kitchen' | 'skin' | 'meals' | 'tracker' | 'settings'

const NAV: { id: Tab; emoji: string; label: string }[] = [
  { id: 'home',    emoji: '🏠', label: 'Dashboard' },
  { id: 'kitchen', emoji: '📸', label: 'Kitchen Scan' },
  { id: 'skin',    emoji: '✨', label: 'Skin Check' },
  { id: 'meals',   emoji: '🥗', label: 'Meal Planner' },
  { id: 'tracker', emoji: '📈', label: 'Progress' },
  { id: 'settings',emoji: '⚙️', label: 'Settings' },
]

const WEEKLY_DATA = [
  { day: 'Mon', score: 72 },
  { day: 'Tue', score: 75 },
  { day: 'Wed', score: 71 },
  { day: 'Thu', score: 78 },
  { day: 'Fri', score: 82 },
  { day: 'Sat', score: 85 },
  { day: 'Sun', score: 88 },
]

const RECENT_SCANS = [
  { label: 'Kitchen Scan', time: '2 hours ago', score: 84, emoji: '📸' },
  { label: 'Skin Analysis', time: 'Yesterday', score: 71, emoji: '✨' },
  { label: 'Skin Simulation', time: '2 days ago', score: null, emoji: '🔮' },
]

const TOP_FOODS = [
  { emoji: '🐟', name: 'Salmon', score: 95, benefit: 'Redness · Wrinkles' },
  { emoji: '🫐', name: 'Blueberries', score: 92, benefit: 'Radiance · Acne' },
  { emoji: '🥑', name: 'Avocado', score: 90, benefit: 'Moisture · Wrinkles' },
  { emoji: '🍠', name: 'Sweet Potato', score: 88, benefit: 'Texture · Radiance' },
]

function Sidebar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <aside style={{ width: 210, background: '#0a1a0e', display: 'flex', flexDirection: 'column', padding: '20px 12px', gap: 2, flexShrink: 0, minHeight: '100vh' }}>
      <div style={{ padding: '4px 12px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 18 }}>🍃</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>MomGlow</span>
      </div>
      {NAV.map(n => (
        <button key={n.id} onClick={() => setTab(n.id)}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s', background: tab === n.id ? 'rgba(168,213,181,0.15)' : 'transparent', color: tab === n.id ? '#a8d5b5' : 'rgba(255,255,255,0.45)', fontFamily: 'inherit', fontSize: 14, fontWeight: tab === n.id ? 600 : 400 }}>
          <span style={{ fontSize: 15 }}>{n.emoji}</span>
          {n.label}
        </button>
      ))}
      <div style={{ flex: 1 }} />
      {/* API Credits */}
      <div style={{ padding: '12px', borderRadius: 10, background: 'rgba(168,213,181,0.08)', border: '1px solid rgba(168,213,181,0.15)' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(168,213,181,0.6)', letterSpacing: '0.08em', marginBottom: 4 }}>API CREDITS</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>847</div>
        <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 99, marginTop: 6 }}>
          <div style={{ height: '100%', width: '84.7%', background: 'linear-gradient(90deg,#5a8a6a,#a8d5b5)', borderRadius: 99 }} />
        </div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>of 1,000 remaining</div>
      </div>
    </aside>
  )
}

function HomeTab() {
  const maxScore = Math.max(...WEEKLY_DATA.map(d => d.score))
  const ACTIONS = [
    { emoji: '📸', label: 'Scan Kitchen',    sub: 'Detect skin foods',    href: '/kitchen',    color: '#5a8a6a' },
    { emoji: '✨', label: 'Skin Check',       sub: 'AI analysis',          href: '/skin',       color: '#d4882a' },
    { emoji: '🥗', label: 'Meal Planner',     sub: 'Skin-smart recipes',   href: '/meals',      color: '#e8603a' },
    { emoji: '🔮', label: 'Simulate',         sub: 'See your future face', href: '/kitchen',    color: '#7c3aed' },
  ]
  return (
    <div style={{ padding: '32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.6px', color: 'var(--charcoal)', marginBottom: 4 }}>Good morning 🌿</h1>
        <p style={{ fontSize: 14, color: 'var(--slate)' }}>Your kitchen skin score this week: <strong style={{ color: 'var(--sage)' }}>84/100</strong></p>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
        {ACTIONS.map(a => (
          <Link key={a.label} href={a.href} style={{ textDecoration: 'none', display: 'block', padding: '20px 16px', borderRadius: 16, background: 'white', border: '1px solid var(--mist)', transition: 'all 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = a.color; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 4px 16px ${a.color}22` }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mist)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{a.emoji}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 2 }}>{a.label}</div>
            <div style={{ fontSize: 12, color: 'var(--slate)' }}>{a.sub}</div>
          </Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Weekly chart */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--slate)', letterSpacing: '0.08em', marginBottom: 16 }}>KITCHEN SCORE — THIS WEEK</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
            {WEEKLY_DATA.map(d => (
              <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: '100%', background: d.score === maxScore ? 'var(--coral)' : 'rgba(90,138,106,0.2)', borderRadius: 4, height: `${(d.score / 100) * 72}px`, transition: 'height 0.5s ease', position: 'relative' }}>
                  {d.score === maxScore && <div style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: 10, fontWeight: 700, color: 'var(--coral)', whiteSpace: 'nowrap' }}>{d.score}</div>}
                </div>
                <div style={{ fontSize: 10, color: 'var(--slate)', fontWeight: 500 }}>{d.day}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top foods */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--slate)', letterSpacing: '0.08em', marginBottom: 16 }}>TOP SKIN FOODS IN YOUR KITCHEN</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {TOP_FOODS.map(f => (
              <div key={f.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 20 }}>{f.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--charcoal)' }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--slate)' }}>{f.benefit}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--sage)' }}>{f.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="card" style={{ padding: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--slate)', letterSpacing: '0.08em', marginBottom: 16 }}>RECENT ACTIVITY</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {RECENT_SCANS.map(r => (
            <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{r.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--charcoal)' }}>{r.label}</div>
                <div style={{ fontSize: 12, color: 'var(--slate)' }}>{r.time}</div>
              </div>
              {r.score && (
                <div style={{ fontSize: 13, fontWeight: 700, color: r.score >= 80 ? 'var(--sage)' : r.score >= 60 ? 'var(--honey)' : 'var(--coral)' }}>{r.score}/100</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TrackerTab() {
  const MONTHS = ['Jan','Feb','Mar','Apr','May']
  const SCORES = [62, 68, 71, 78, 84]
  const CONCERNS = [
    { label: 'Dark Circles', before: 38, after: 58, food: 'Spinach + Banana' },
    { label: 'Radiance',     before: 45, after: 72, food: 'Blueberries + Lemon' },
    { label: 'Acne',         before: 52, after: 74, food: 'Walnuts + Greek Yogurt' },
    { label: 'Redness',      before: 44, after: 65, food: 'Salmon + Green Tea' },
    { label: 'Texture',      before: 55, after: 76, food: 'Sweet Potato + Eggs' },
  ]
  return (
    <div style={{ padding: '32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.6px', color: 'var(--charcoal)', marginBottom: 4 }}>Progress Tracker</h1>
        <p style={{ fontSize: 14, color: 'var(--slate)' }}>Your skin improvement over time — powered by consistent eating</p>
      </div>

      {/* Score trend */}
      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--slate)', letterSpacing: '0.08em', marginBottom: 20 }}>KITCHEN SKIN SCORE — 5 MONTHS</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 100 }}>
          {MONTHS.map((m, i) => (
            <div key={m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: i === 4 ? 'var(--coral)' : 'var(--slate)' }}>{SCORES[i]}</div>
              <div style={{ width: '100%', borderRadius: 6, background: i === 4 ? 'var(--coral)' : 'rgba(90,138,106,0.25)', height: `${(SCORES[i] / 100) * 80}px`, transition: 'height 0.6s ease' }} />
              <div style={{ fontSize: 11, color: 'var(--slate)', fontWeight: 500 }}>{m}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(90,138,106,0.06)', border: '1px solid rgba(90,138,106,0.15)', borderRadius: 8, fontSize: 13, color: 'var(--sage)', fontWeight: 500 }}>
          📈 +22 points in 5 months — just from eating what's already in your kitchen
        </div>
      </div>

      {/* Concern improvements */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--slate)', letterSpacing: '0.08em', marginBottom: 20 }}>SKIN CONCERN IMPROVEMENTS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {CONCERNS.map(c => (
            <div key={c.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)' }}>{c.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--sage)' }}>+{c.after - c.before} pts</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <div style={{ flex: 1, height: 6, background: 'var(--mist)', borderRadius: 99, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${c.before}%`, background: 'var(--sand)', borderRadius: 99 }} />
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${c.after}%`, background: 'linear-gradient(90deg,var(--sage),#a8d5b5)', borderRadius: 99, transition: 'width 0.8s ease' }} />
                </div>
                <span style={{ fontSize: 11, color: 'var(--slate)', whiteSpace: 'nowrap' }}>{c.before} → {c.after}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--slate)' }}>Key foods: <strong style={{ color: 'var(--charcoal)' }}>{c.food}</strong></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SettingsTab() {
  const [goals, setGoals] = useState<string[]>([])
  useEffect(() => {
    try { setGoals(JSON.parse(localStorage.getItem('mg_goals') || '[]')) } catch {}
  }, [])
  return (
    <div style={{ padding: '32px', overflowY: 'auto', flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.6px', color: 'var(--charcoal)', marginBottom: 4 }}>Settings</h1>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 500 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 12 }}>Skin Goals</div>
          {goals.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {goals.map(g => <span key={g} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 999, background: 'rgba(232,96,58,0.08)', color: 'var(--coral)', fontWeight: 600, border: '1px solid rgba(232,96,58,0.2)' }}>{g.replace('_', ' ')}</span>)}
            </div>
          ) : <p style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 12 }}>No goals set yet</p>}
          <Link href="/onboarding" style={{ fontSize: 13, color: 'var(--coral)', fontWeight: 600, textDecoration: 'none' }}>Update goals →</Link>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>API Key</div>
          <div style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 8 }}>Perfect Corp YouCam API key for skin simulation and analysis.</div>
          <div style={{ padding: '8px 12px', background: 'var(--cream)', borderRadius: 8, fontSize: 12, fontFamily: 'monospace', color: 'var(--slate)', border: '1px solid var(--mist)' }}>sk-nAlDD07h...VUBct (bundled)</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>About</div>
          <div style={{ fontSize: 13, color: 'var(--slate)', lineHeight: 1.6 }}>MomGlow Kitchen — Nori Mother's Day AI Challenge 2026.<br />Built with Perfect Corp YouCam API (Skin Simulation + Skin Analysis HD + Makeup VTO).</div>
        </div>
      </div>
    </div>
  )
}

function DashboardContent() {
  const [tab, setTab] = useState<Tab>('home')

  const content: Record<Tab, React.ReactNode> = {
    home:    <HomeTab />,
    kitchen: <div style={{ padding: 32, flex: 1 }}><h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Kitchen Scanner</h2><Link href="/kitchen" className="btn-primary">Open Kitchen Scanner →</Link></div>,
    skin:    <div style={{ padding: 32, flex: 1 }}><h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Skin Check</h2><Link href="/skin" className="btn-primary">Open Skin Analysis →</Link></div>,
    meals:   <div style={{ padding: 32, flex: 1 }}><h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Meal Planner</h2><Link href="/meals" className="btn-primary">Open Meal Planner →</Link></div>,
    tracker: <TrackerTab />,
    settings:<SettingsTab />,
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--cream)' }}>
      <Sidebar tab={tab} setTab={setTab} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {content[tab]}
      </main>
    </div>
  )
}

export default function DashboardPage() {
  return <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--cream)' }} />}><DashboardContent /></Suspense>
}
