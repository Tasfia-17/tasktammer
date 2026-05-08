'use client'
import { useState, useRef } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import foodsData from '@/data/foods.json'

type Food = typeof foodsData[0]
type Step = 'scan' | 'inventory' | 'selfie' | 'simulating' | 'result'

const CATEGORIES = ['all', 'fruits', 'vegetables', 'protein', 'nuts', 'dairy', 'grains', 'seeds', 'beverages', 'other']

// Simulate AI food detection from image (in production: use vision API)
function detectFoodsFromImage(): Food[] {
  // Returns a realistic subset as if detected from a fridge photo
  const detected = ['blueberries', 'salmon', 'spinach', 'eggs', 'greek-yogurt', 'avocado', 'carrots', 'tomatoes', 'oats', 'lemon']
  return foodsData.filter(f => detected.includes(f.id))
}

async function pollTask(endpoint: string, taskId: string): Promise<any> {
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 2000))
    const d = await fetch(`/api/vto/${endpoint}/${taskId}`).then(r => r.json())
    if (d?.data?.task_status === 'success') return d.data.results
    if (d?.data?.task_status === 'error') throw new Error(`${endpoint} failed`)
  }
  throw new Error('Timed out')
}

export default function KitchenPage() {
  const [step, setStep] = useState<Step>('scan')
  const [kitchenPreview, setKitchenPreview] = useState<string | null>(null)
  const [detectedFoods, setDetectedFoods] = useState<Food[]>([])
  const [selectedFoods, setSelectedFoods] = useState<Set<string>>(new Set())
  const [catFilter, setCatFilter] = useState('all')
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null)
  const [simResult, setSimResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const kitchenRef = useRef<HTMLInputElement>(null)
  const selfieRef = useRef<HTMLInputElement>(null)

  const kitchenScore = detectedFoods.length
    ? Math.round(selectedFoods.size > 0
        ? [...selectedFoods].reduce((sum, id) => sum + (foodsData.find(f => f.id === id)?.skinScore ?? 0), 0) / selectedFoods.size
        : detectedFoods.reduce((sum, f) => sum + f.skinScore, 0) / detectedFoods.length)
    : 0

  const impactScore = selectedFoods.size > 0
    ? [...selectedFoods].reduce((sum, id) => sum + (foodsData.find(f => f.id === id)?.simEffect ?? 0), 0) / selectedFoods.size
    : 0.7

  const handleKitchenScan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    setKitchenPreview(URL.createObjectURL(f))
    // Simulate AI detection with a brief delay
    setTimeout(() => {
      const foods = detectFoodsFromImage()
      setDetectedFoods(foods)
      setSelectedFoods(new Set(foods.map(f => f.id)))
      setStep('inventory')
    }, 1200)
  }

  const toggleFood = (id: string) => {
    setSelectedFoods(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const runSimulation = async () => {
    if (!selfieRef.current?.files?.[0]) return
    setStep('simulating')
    setError(null)
    try {
      const fd = new FormData()
      fd.append('file', selfieRef.current.files[0])
      fd.append('api', 'skin-simulation')
      const { file_id } = await fetch('/api/vto/upload', { method: 'POST', body: fd }).then(r => r.json())
      if (!file_id) throw new Error('Upload failed')

      const taskData = await fetch('/api/vto/skin-simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ src_file_id: file_id, impact_score: impactScore })
      }).then(r => r.json())

      const task_id = taskData?.data?.task_id
      if (!task_id) throw new Error('No task ID')

      const results = await pollTask('skin-simulation', task_id)
      setSimResult(results?.url)
      setStep('result')
    } catch (e: any) {
      setError(e.message)
      setStep('selfie')
    }
  }

  const filtered = catFilter === 'all' ? detectedFoods : detectedFoods.filter(f => f.category === catFilter)
  const scoreColor = kitchenScore >= 80 ? 'var(--sage)' : kitchenScore >= 60 ? 'var(--honey)' : 'var(--coral)'

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '88px 32px 80px' }}>
        <Link href="/" className="iris-link" style={{ display: 'inline-block', marginBottom: 24, color: 'var(--coral)', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>← Home</Link>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, alignItems: 'center' }}>
          {(['scan', 'inventory', 'selfie', 'result'] as const).map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, background: step === s ? 'var(--coral)' : ['scan','inventory','selfie','result'].indexOf(step) > i ? 'var(--sage)' : 'var(--mist)', color: step === s || ['scan','inventory','selfie','result'].indexOf(step) > i ? 'white' : 'var(--slate)', transition: 'all 0.3s' }}>{i + 1}</div>
              <span style={{ fontSize: 13, fontWeight: 500, color: step === s ? 'var(--charcoal)' : 'var(--slate)' }}>
                {['Scan Kitchen', 'Your Foods', 'Your Face', 'Results'][i]}
              </span>
              {i < 3 && <div style={{ width: 24, height: 1, background: 'var(--mist)' }} />}
            </div>
          ))}
        </div>

        {/* STEP 1: Scan */}
        {step === 'scan' && (
          <div className="anim-up">
            <div style={{ marginBottom: 28 }}>
              <h1 className="h2" style={{ color: 'var(--charcoal)', marginBottom: 8 }}>Scan your kitchen</h1>
              <p className="small" style={{ color: 'var(--slate)' }}>Photo of your fridge, pantry, or grocery haul. AI detects every food item automatically.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <label style={{ cursor: 'pointer' }}>
                <input ref={kitchenRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleKitchenScan} />
                <div className="card" style={{ padding: 32, textAlign: 'center', border: `2px dashed ${kitchenPreview ? 'var(--coral)' : 'var(--sand)'}`, background: kitchenPreview ? 'rgba(255,107,74,0.03)' : 'white', transition: 'all 0.2s', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  {kitchenPreview
                    ? <><img src={kitchenPreview} alt="Kitchen" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }} /><div style={{ fontSize: 13, color: 'var(--coral)', fontWeight: 600 }}>Detecting foods...</div></>
                    : <><div style={{ fontSize: 48, marginBottom: 16 }}>📸</div><div style={{ fontSize: 16, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>Upload a kitchen photo</div><div style={{ fontSize: 13, color: 'var(--slate)' }}>Fridge · Pantry · Grocery haul</div></>
                  }
                </div>
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 12 }}>What we detect</div>
                  {['Fruits & vegetables', 'Proteins (meat, fish, eggs)', 'Dairy & alternatives', 'Nuts, seeds & grains', 'Beverages'].map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--sage)' }} />
                      <span style={{ fontSize: 13, color: 'var(--slate)' }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="card" style={{ padding: 20, background: 'rgba(255,107,74,0.04)', border: '1px solid rgba(255,107,74,0.15)' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--coral)', marginBottom: 8 }}>💡 The Mom Tax</div>
                  <div style={{ fontSize: 13, color: 'var(--slate)', lineHeight: 1.5 }}>72% of moms eat whatever is left after feeding the kids. Your kitchen already has your best skincare routine. You just haven't been eating it.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Inventory */}
        {step === 'inventory' && (
          <div className="anim-up">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h1 className="h2" style={{ color: 'var(--charcoal)', marginBottom: 8 }}>Your kitchen skin score</h1>
                <p className="small" style={{ color: 'var(--slate)' }}>Select the foods you want to evaluate. Deselect any you don't eat.</p>
              </div>
              <div className="card" style={{ padding: '16px 24px', textAlign: 'center', minWidth: 140 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--slate)', letterSpacing: '0.08em', marginBottom: 4 }}>KITCHEN SCORE</div>
                <div style={{ fontSize: 40, fontWeight: 700, color: scoreColor }}>{kitchenScore}</div>
                <div style={{ fontSize: 11, color: 'var(--slate)' }}>out of 100</div>
              </div>
            </div>

            {/* Category filter */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
              {CATEGORIES.filter(c => c === 'all' || detectedFoods.some(f => f.category === c)).map(c => (
                <button key={c} onClick={() => setCatFilter(c)}
                  style={{ padding: '6px 14px', borderRadius: 999, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', background: catFilter === c ? 'var(--coral)' : 'var(--mist)', color: catFilter === c ? 'white' : 'var(--slate)', transition: 'all 0.15s' }}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </button>
              ))}
            </div>

            {/* Food grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginBottom: 28 }}>
              {filtered.map(food => {
                const selected = selectedFoods.has(food.id)
                return (
                  <button key={food.id} onClick={() => toggleFood(food.id)}
                    style={{ padding: 0, border: `2px solid ${selected ? 'var(--coral)' : 'var(--mist)'}`, borderRadius: 16, cursor: 'pointer', background: selected ? 'rgba(255,107,74,0.04)' : 'white', textAlign: 'left', transition: 'all 0.15s', fontFamily: 'inherit' }}>
                    <div style={{ padding: '16px 16px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span style={{ fontSize: 28 }}>{food.emoji}</span>
                        <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${selected ? 'var(--coral)' : 'var(--sand)'}`, background: selected ? 'var(--coral)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {selected && <svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>}
                        </div>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 4 }}>{food.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--slate)', marginBottom: 10, lineHeight: 1.4 }}>{food.skinBenefit}</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {food.targets.map(t => (
                            <span key={t} style={{ fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 999, background: 'rgba(139,168,136,0.12)', color: 'var(--sage)' }}>
                              {t.replace('_', ' ')}
                            </span>
                          ))}
                        </div>
                        <span style={{ fontSize: 16, fontWeight: 700, color: food.skinScore >= 85 ? 'var(--sage)' : food.skinScore >= 75 ? 'var(--honey)' : 'var(--coral)' }}>{food.skinScore}</span>
                      </div>
                    </div>
                    <div style={{ padding: '8px 16px 12px', borderTop: '1px solid var(--mist)', fontSize: 11, color: 'var(--coral)', fontWeight: 500, fontStyle: 'italic' }}>
                      "{food.momNote}"
                    </div>
                  </button>
                )
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ fontSize: 14, color: 'var(--slate)' }}>
                <strong style={{ color: 'var(--charcoal)' }}>{selectedFoods.size}</strong> foods selected · Average skin score: <strong style={{ color: scoreColor }}>{kitchenScore}</strong>
              </div>
              <button onClick={() => setStep('selfie')} className="btn-primary" disabled={selectedFoods.size === 0}>
                See Your Face After Eating These →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Selfie */}
        {step === 'selfie' && (
          <div className="anim-up">
            <div style={{ marginBottom: 28 }}>
              <h1 className="h2" style={{ color: 'var(--charcoal)', marginBottom: 8 }}>Now, your face</h1>
              <p className="small" style={{ color: 'var(--slate)' }}>Upload a selfie. Perfect Corp AI will render your face after 4 weeks of consistently eating your selected foods.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <label style={{ cursor: 'pointer', display: 'block' }}>
                  <input ref={selfieRef} type="file" accept="image/jpeg,image/png" style={{ display: 'none' }}
                    onChange={e => { const f = e.target.files?.[0]; if (f) setSelfiePreview(URL.createObjectURL(f)) }}
                    aria-label="Upload selfie for skin simulation" />
                  <div className="card" style={{ padding: 24, textAlign: 'center', border: `2px dashed ${selfiePreview ? 'var(--coral)' : 'var(--sand)'}`, background: selfiePreview ? 'rgba(255,107,74,0.03)' : 'white', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    {selfiePreview
                      ? <img src={selfiePreview} alt="Selfie" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 12 }} />
                      : <><div style={{ fontSize: 48, marginBottom: 16 }}>🤳</div><div style={{ fontSize: 16, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>Upload a selfie</div><div style={{ fontSize: 13, color: 'var(--slate)' }}>Close-up · Good lighting · No glasses</div></>
                    }
                  </div>
                </label>
                {error && <div style={{ marginTop: 12, padding: '10px 14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, fontSize: 13, color: '#dc2626' }}>{error}</div>}
                <button onClick={runSimulation} disabled={!selfiePreview} className="btn-primary" style={{ width: '100%', marginTop: 16 }}>
                  Show Me My Face After This Food →
                </button>
              </div>
              <div className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 16 }}>What the simulation shows</div>
                <div style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 20, lineHeight: 1.6 }}>
                  Based on your <strong>{selectedFoods.size} selected foods</strong> (avg score: <strong style={{ color: scoreColor }}>{kitchenScore}</strong>), the simulation will show your face after 4 weeks of consistently eating them.
                </div>
                {[
                  { label: 'Wrinkles', desc: 'Collagen synthesis from Vitamin C, omega-3s' },
                  { label: 'Radiance', desc: 'Antioxidants, hydration, polyphenols' },
                  { label: 'Redness', desc: 'Anti-inflammatory omega-3s, antioxidants' },
                  { label: 'Texture', desc: 'Fatty acids, zinc, Vitamin A for cell turnover' },
                  { label: 'Acne', desc: 'Zinc and sulfur compounds for skin clarity' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--sage)', marginTop: 5, flexShrink: 0 }} />
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--charcoal)' }}>{item.label}</span>
                      <span style={{ fontSize: 12, color: 'var(--slate)' }}> — {item.desc}</span>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(139,168,136,0.08)', border: '1px solid rgba(139,168,136,0.2)', borderRadius: 10, fontSize: 12, color: 'var(--sage)', fontWeight: 500 }}>
                  Powered by Perfect Corp Skin Simulation API
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP: Simulating */}
        {step === 'simulating' && (
          <div style={{ textAlign: 'center', padding: '80px 0' }} className="anim-in">
            <div style={{ width: 48, height: 48, border: '3px solid var(--mist)', borderTopColor: 'var(--coral)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 24px' }} />
            <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>Simulating your skin...</div>
            <div style={{ fontSize: 14, color: 'var(--slate)', marginBottom: 32 }}>Perfect Corp AI is rendering your face after 4 weeks of eating your kitchen foods</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[...selectedFoods].slice(0, 6).map(id => {
                const food = foodsData.find(f => f.id === id)
                return food ? <span key={id} style={{ fontSize: 24 }}>{food.emoji}</span> : null
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Result */}
        {step === 'result' && simResult && (
          <div className="anim-up">
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,168,136,0.1)', border: '1px solid rgba(139,168,136,0.2)', borderRadius: 999, padding: '6px 14px', marginBottom: 16 }}>
                <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="7" fill="#8ba888"/><path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--sage)' }}>Simulation complete</span>
              </div>
              <h1 className="h2" style={{ color: 'var(--charcoal)', marginBottom: 8 }}>This is your face after eating your kitchen.</h1>
              <p className="small" style={{ color: 'var(--slate)' }}>4 weeks of consistently eating your {selectedFoods.size} selected foods. No new products. No new budget.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--slate)', textAlign: 'center', marginBottom: 8, letterSpacing: '0.06em' }}>BEFORE</div>
                {selfiePreview && <img src={selfiePreview} alt="Before" style={{ width: '100%', borderRadius: 16, aspectRatio: '1', objectFit: 'cover' }} />}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--coral)', textAlign: 'center', marginBottom: 8, letterSpacing: '0.06em' }}>AFTER 4 WEEKS ✦</div>
                <img src={simResult} alt="After eating your kitchen foods" style={{ width: '100%', borderRadius: 16, aspectRatio: '1', objectFit: 'cover' }} />
              </div>
            </div>

            {/* What changed */}
            <div className="card" style={{ padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 16 }}>What your kitchen is doing for your skin</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
                {[...selectedFoods].slice(0, 6).map(id => {
                  const food = foodsData.find(f => f.id === id)
                  if (!food) return null
                  return (
                    <div key={id} style={{ padding: '12px 14px', background: 'rgba(139,168,136,0.06)', borderRadius: 12, border: '1px solid rgba(139,168,136,0.15)' }}>
                      <div style={{ fontSize: 20, marginBottom: 4 }}>{food.emoji}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 2 }}>{food.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--sage)' }}>{food.targets.map(t => t.replace('_', ' ')).join(' · ')}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              <a href={simResult} download="momglow-result.jpg" className="btn-secondary" style={{ justifyContent: 'center', fontSize: 14 }}>Save Image</a>
              <Link href="/skin" className="btn-secondary" style={{ justifyContent: 'center', fontSize: 14 }}>Check My Skin</Link>
              <Link href="/meals" className="btn-primary" style={{ justifyContent: 'center', fontSize: 14 }}>Skin-Smart Meal Plan →</Link>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
