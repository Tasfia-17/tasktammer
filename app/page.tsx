'use client'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'

const STATS = [
  { num: '80%', label: 'of household food decisions are made by moms' },
  { num: '72%', label: 'of moms eat whatever is left after feeding the kids' },
  { num: '$1,200', label: 'average mom spends on skincare yearly' },
  { num: '0', label: 'apps show moms what their food does for their face' },
]

const HOW = [
  { step: '01', icon: '📸', title: 'Scan your kitchen', desc: 'Photo of your fridge, pantry, or grocery haul. AI detects every food item. No manual entry.' },
  { step: '02', icon: '🍃', title: 'See your skin nutrition score', desc: 'Every food gets a Skinfo card — exactly how it benefits your skin, with a score.' },
  { step: '03', icon: '✨', title: 'See your face after eating it', desc: 'Upload a selfie. Perfect Corp AI renders your face after 4 weeks of consistently eating those foods.' },
  { step: '04', icon: '🛒', title: 'Fill the gaps', desc: 'See what\'s missing for your top skin concern. Reorder in one tap.' },
]

export default function Home() {
  return (
    <div style={{ background: 'var(--cream)' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: `
          radial-gradient(circle at 70% 40%, rgba(255,155,122,0.25) 0, transparent 50%),
          radial-gradient(circle at 20% 80%, rgba(139,168,136,0.2) 0, transparent 50%),
          var(--cream)
        `,
        padding: '80px 32px 60px',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div className="anim-up">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,74,0.1)', border: '1px solid rgba(255,107,74,0.2)', borderRadius: 999, padding: '6px 14px', marginBottom: 24 }}>
              <span style={{ fontSize: 14 }}>🍃</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--coral)' }}>Nori Mother's Day Challenge</span>
            </div>
            <h1 className="h1" style={{ marginBottom: 20, color: 'var(--charcoal)' }}>
              Your fridge is already your best skincare routine.
            </h1>
            <p className="body" style={{ color: 'var(--slate)', marginBottom: 12, maxWidth: 480 }}>
              You buy the blueberries. You pack them in the lunchbox. You eat the bruised ones at the bottom.
            </p>
            <p className="body" style={{ color: 'var(--slate)', marginBottom: 36, maxWidth: 480 }}>
              MomGlow Kitchen scans your kitchen, scores every food for your skin, and shows you your actual face after eating them. No new products. No new budget. Just the food you already have.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/onboarding" className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>
                Get Started →
              </Link>
              <Link href="/kitchen" className="btn-secondary">
                Scan My Kitchen
              </Link>
            </div>
          </div>

          {/* Hero visual — floating food + skin cards */}
          <div style={{ position: 'relative', height: 480 }} className="anim-in">
            {/* Main card */}
            <div className="card" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', padding: 24, width: 280, textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🫐</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--charcoal)', marginBottom: 4 }}>Blueberries</div>
              <div style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 16 }}>Antioxidants · Vitamin C · Polyphenols</div>
              <div style={{ background: 'rgba(139,168,136,0.1)', borderRadius: 12, padding: '10px 16px' }}>
                <div style={{ fontSize: 12, color: 'var(--sage)', fontWeight: 600, marginBottom: 4 }}>SKIN SCORE</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--sage)' }}>92</div>
                <div style={{ fontSize: 11, color: 'var(--slate)' }}>Fights oxidative stress — the #1 cause of dull skin in sleep-deprived moms</div>
              </div>
            </div>
            {/* Floating badges */}
            {[
              { top: '8%', left: '5%', emoji: '🐟', label: 'Salmon', score: 95, color: '#ff9b7a' },
              { top: '8%', right: '5%', emoji: '🥑', label: 'Avocado', score: 90, color: '#8ba888' },
              { bottom: '12%', left: '0%', emoji: '🍠', label: 'Sweet Potato', score: 88, color: '#f4a261' },
              { bottom: '12%', right: '0%', emoji: '🥬', label: 'Spinach', score: 87, color: '#8ba888' },
            ].map((b, i) => (
              <div key={i} className="card" style={{ position: 'absolute', ...b, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8, minWidth: 130 }}>
                <span style={{ fontSize: 20 }}>{b.emoji}</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--charcoal)' }}>{b.label}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: b.color }}>Score: {b.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--charcoal)', padding: '60px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
          {STATS.map(s => (
            <div key={s.num} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: 'var(--peach)', marginBottom: 8 }}>{s.num}</div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* The Mom Tax */}
      <section style={{ padding: '80px 32px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--coral)', letterSpacing: '0.08em', marginBottom: 16 }}>THE MOM TAX</div>
          <h2 className="h2" style={{ marginBottom: 24 }}>You cook for everyone else. When do you eat for yourself?</h2>
          <p className="body" style={{ color: 'var(--slate)', marginBottom: 16 }}>
            Moms make 80% of household food decisions. They plan meals around their kids' nutrition, their partner's preferences, their family's health. They read food labels for their children.
          </p>
          <p className="body" style={{ color: 'var(--slate)', marginBottom: 40 }}>
            But nobody has ever shown a mom what her food does for <em>her own face</em>. She's surrounded by skin-beneficial foods every single day — and has no idea they're also the most powerful skincare routine she could have.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {[
              { emoji: '🫐', text: 'The blueberries you pack in the lunchbox' },
              { emoji: '🐟', text: 'The salmon you made for dinner' },
              { emoji: '🥬', text: 'The spinach in the family smoothie' },
            ].map(item => (
              <div key={item.emoji} className="card" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{item.emoji}</div>
                <div style={{ fontSize: 13, color: 'var(--slate)' }}>{item.text}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--coral)', marginTop: 8 }}>→ Also your best skin food</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '80px 32px', background: 'white' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--coral)', letterSpacing: '0.08em', marginBottom: 12 }}>HOW IT WORKS</div>
            <h2 className="h2">From fridge to face in 4 steps</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {HOW.map(h => (
              <div key={h.step} style={{ textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,107,74,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24 }}>{h.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--coral)', letterSpacing: '0.1em', marginBottom: 8 }}>STEP {h.step}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>{h.title}</div>
                <div style={{ fontSize: 14, color: 'var(--slate)', lineHeight: 1.5 }}>{h.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 32px', background: 'var(--coral)', textAlign: 'center' }}>
        <h2 className="h2" style={{ color: 'white', marginBottom: 16 }}>Your kitchen is already working for your skin.</h2>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.85)', marginBottom: 36 }}>You just didn't know it yet.</p>
        <Link href="/kitchen" style={{ background: 'white', color: 'var(--coral)', fontSize: 16, fontWeight: 700, padding: '16px 40px', borderRadius: 12, textDecoration: 'none', display: 'inline-block' }}>
          Scan My Kitchen Now →
        </Link>
      </section>
    </div>
  )
}
