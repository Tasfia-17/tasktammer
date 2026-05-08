'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? 'rgba(250,248,244,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--mist)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>🍃</span>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--charcoal)', letterSpacing: '-0.3px' }}>MomGlow Kitchen</span>
        </Link>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {[['Kitchen', '/kitchen'], ['Skin Check', '/skin'], ['Meal Plan', '/meals'], ['Dashboard', '/dashboard']].map(([l, h]) => (
            <Link key={h} href={h} style={{ fontSize: 14, fontWeight: 500, color: 'var(--slate)', padding: '6px 14px', borderRadius: 8, textDecoration: 'none', transition: 'color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--charcoal)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--slate)'}>
              {l}
            </Link>
          ))}
        </nav>
        <Link href="/onboarding" className="btn-primary" style={{ fontSize: 13, padding: '8px 20px' }}>
          Get Started
        </Link>
      </div>
    </header>
  )
}
