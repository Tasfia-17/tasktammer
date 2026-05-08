'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Navbar } from '@/components/Navbar'

const MEALS = [
  {
    name: 'Blueberry Overnight Oats',
    emoji: '🫐',
    time: '5 min prep',
    skinScore: 88,
    kidFriendly: true,
    foods: ['Blueberries', 'Oats', 'Greek Yogurt', 'Chia Seeds'],
    skinBenefit: 'Antioxidants + probiotics + omega-3s. Targets radiance, acne, and texture.',
    momNote: 'Make it the night before. Kids love it. You eat it too.',
    targets: ['radiance', 'acne', 'texture'],
  },
  {
    name: 'Salmon & Broccoli Stir-Fry',
    emoji: '🐟',
    time: '20 min',
    skinScore: 95,
    kidFriendly: true,
    foods: ['Salmon', 'Broccoli', 'Bell Pepper', 'Garlic'],
    skinBenefit: 'Omega-3s + Vitamin C + sulforaphane. Targets redness, wrinkles, and radiance.',
    momNote: 'The dinner you make for the family. You needed it most.',
    targets: ['redness', 'wrinkles', 'radiance'],
  },
  {
    name: 'Sweet Potato Tacos',
    emoji: '🍠',
    time: '25 min',
    skinScore: 84,
    kidFriendly: true,
    foods: ['Sweet Potato', 'Avocado', 'Tomatoes', 'Spinach'],
    skinBenefit: 'Vitamin A + healthy fats + lycopene. Targets texture, moisture, and redness.',
    momNote: 'Kids build their own. Hidden Vitamin A in every bite.',
    targets: ['texture', 'moisture', 'redness'],
  },
  {
    name: 'Avocado Egg Toast',
    emoji: '🥑',
    time: '10 min',
    skinScore: 86,
    kidFriendly: true,
    foods: ['Avocado', 'Eggs', 'Lemon', 'Spinach'],
    skinBenefit: 'Healthy fats + biotin + Vitamin C. Targets wrinkles, texture, and radiance.',
    momNote: 'The breakfast you make in 10 minutes. Eat it yourself.',
    targets: ['wrinkles', 'texture', 'radiance'],
  },
  {
    name: 'Walnut Banana Smoothie',
    emoji: '🍌',
    time: '3 min',
    skinScore: 80,
    kidFriendly: true,
    foods: ['Banana', 'Walnuts', 'Greek Yogurt', 'Blueberries'],
    skinBenefit: 'Omega-3s + potassium + probiotics. Targets dark circles, acne, and moisture.',
    momNote: 'The smoothie you make for the kids. Make one for yourself.',
    targets: ['dark circles', 'acne', 'moisture'],
  },
  {
    name: 'Tomato Lentil Soup',
    emoji: '🍅',
    time: '30 min',
    skinScore: 82,
    kidFriendly: true,
    foods: ['Tomatoes', 'Garlic', 'Spinach', 'Lemon'],
    skinBenefit: 'Lycopene + zinc + iron. Targets redness, acne, and radiance.',
    momNote: 'Batch cook on Sunday. Skin-smart all week.',
    targets: ['redness', 'acne', 'radiance'],
  },
  {
    name: 'Carrot & Hummus Snack',
    emoji: '🥕',
    time: '2 min',
    skinScore: 78,
    kidFriendly: true,
    foods: ['Carrots', 'Peanut Butter'],
    skinBenefit: 'Beta-carotene + Vitamin E. Targets texture and moisture.',
    momNote: 'The snack you cut for the kids. Cut some for yourself.',
    targets: ['texture', 'moisture'],
  },
  {
    name: 'Green Tea & Dark Chocolate',
    emoji: '🍵',
    time: '2 min',
    skinScore: 79,
    kidFriendly: false,
    foods: ['Green Tea', 'Dark Chocolate'],
    skinBenefit: 'EGCG + flavonoids. Targets redness and radiance.',
    momNote: 'Your guilt-free afternoon break. It\'s also skincare.',
    targets: ['redness', 'radiance'],
  },
]

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function MealsPage() {
  const [kidFriendlyOnly, setKidFriendlyOnly] = useState(false)
  const [selectedMeals, setSelectedMeals] = useState<Set<string>>(new Set())

  const filtered = kidFriendlyOnly ? MEALS.filter(m => m.kidFriendly) : MEALS
  const avgScore = filtered.length ? Math.round(filtered.reduce((s, m) => s + m.skinScore, 0) / filtered.length) : 0

  const toggle = (name: string) => setSelectedMeals(prev => {
    const next = new Set(prev)
    next.has(name) ? next.delete(name) : next.add(name)
    return next
  })

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '88px 32px 80px' }}>
        <Link href="/" style={{ display: 'inline-block', marginBottom: 24, color: 'var(--coral)', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>← Home</Link>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 className="h2" style={{ color: 'var(--charcoal)', marginBottom: 8 }}>Skin-Smart Family Meals</h1>
            <p className="small" style={{ color: 'var(--slate)' }}>Kid-friendly recipes with high skin scores for mom. You don't have to choose between feeding your family and taking care of yourself.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <div onClick={() => setKidFriendlyOnly(!kidFriendlyOnly)} style={{ width: 40, height: 22, borderRadius: 999, background: kidFriendlyOnly ? 'var(--coral)' : 'var(--mist)', position: 'relative', transition: 'background 0.2s', cursor: 'pointer' }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 2, left: kidFriendlyOnly ? 20 : 2, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--charcoal)' }}>Kid-friendly only</span>
            </label>
            <div className="card" style={{ padding: '8px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--slate)', fontWeight: 600 }}>AVG SKIN SCORE</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--sage)' }}>{avgScore}</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 40 }}>
          {filtered.map(meal => {
            const selected = selectedMeals.has(meal.name)
            return (
              <div key={meal.name} className="card" style={{ overflow: 'hidden', border: `2px solid ${selected ? 'var(--coral)' : 'var(--mist)'}`, transition: 'all 0.15s' }}>
                <div style={{ padding: '20px 20px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 32 }}>{meal.emoji}</span>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--charcoal)' }}>{meal.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--slate)' }}>{meal.time} {meal.kidFriendly && '· 👶 Kid-friendly'}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: meal.skinScore >= 85 ? 'var(--sage)' : 'var(--honey)' }}>{meal.skinScore}</div>
                      <div style={{ fontSize: 10, color: 'var(--slate)' }}>skin score</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--slate)', marginBottom: 10, lineHeight: 1.5 }}>{meal.skinBenefit}</div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 12 }}>
                    {meal.targets.map(t => (
                      <span key={t} style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 999, background: 'rgba(139,168,136,0.1)', color: 'var(--sage)' }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {meal.foods.map(f => <span key={f} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'var(--cream)', border: '1px solid var(--mist)', color: 'var(--slate)' }}>{f}</span>)}
                  </div>
                </div>
                <div style={{ padding: '10px 20px 14px', borderTop: '1px solid var(--mist)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, color: 'var(--coral)', fontStyle: 'italic', fontWeight: 500 }}>"{meal.momNote}"</span>
                  <button onClick={() => toggle(meal.name)} style={{ padding: '6px 14px', borderRadius: 8, border: `1px solid ${selected ? 'var(--coral)' : 'var(--mist)'}`, background: selected ? 'var(--coral)' : 'transparent', color: selected ? 'white' : 'var(--slate)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>
                    {selected ? '✓ Added' : '+ Add to plan'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {selectedMeals.size > 0 && (
          <div className="card" style={{ padding: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 16 }}>Your weekly skin-smart plan ({selectedMeals.size} meals)</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 20 }}>
              {DAYS.map((day, i) => {
                const meal = [...selectedMeals][i % selectedMeals.size]
                const mealData = MEALS.find(m => m.name === meal)
                return (
                  <div key={day} style={{ textAlign: 'center', padding: '12px 8px', background: 'var(--cream)', borderRadius: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--slate)', marginBottom: 6 }}>{day.slice(0, 3).toUpperCase()}</div>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{mealData?.emoji}</div>
                    <div style={{ fontSize: 10, color: 'var(--charcoal)', fontWeight: 500, lineHeight: 1.3 }}>{mealData?.name.split(' ').slice(0, 2).join(' ')}</div>
                  </div>
                )
              })}
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/kitchen" className="btn-primary">Scan My Kitchen →</Link>
              <button onClick={() => { const list = [...selectedMeals].flatMap(name => MEALS.find(m => m.name === name)?.foods ?? []).filter((v, i, a) => a.indexOf(v) === i).join('\n'); navigator.clipboard?.writeText(list) }} className="btn-secondary">
                Copy Shopping List
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
