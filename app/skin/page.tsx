'use client'
import { useState, useRef } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import foodsData from '@/data/foods.json'

type S = 'idle' | 'uploading' | 'processing' | 'done' | 'error'

const CONCERNS: Record<string, { label: string; foodFix: string[] }> = {
  hd_dark_circle: { label: 'Dark Circles', foodFix: ['spinach', 'banana', 'blueberries'] },
  hd_eye_bag:     { label: 'Eye Bags',     foodFix: ['banana', 'green-tea', 'blueberries'] },
  hd_radiance:    { label: 'Radiance',     foodFix: ['blueberries', 'bell-pepper', 'lemon'] },
  hd_moisture:    { label: 'Moisture',     foodFix: ['avocado', 'dark-chocolate', 'peanut-butter'] },
  hd_wrinkle:     { label: 'Wrinkles',     foodFix: ['salmon', 'avocado', 'broccoli'] },
  hd_acne:        { label: 'Acne',         foodFix: ['walnuts', 'greek-yogurt', 'garlic'] },
  hd_redness:     { label: 'Redness',      foodFix: ['salmon', 'chia-seeds', 'green-tea'] },
  hd_texture:     { label: 'Texture',      foodFix: ['sweet-potato', 'carrots', 'eggs'] },
  hd_oiliness:    { label: 'Oiliness',     foodFix: ['green-tea', 'blueberries', 'oats'] },
  hd_firmness:    { label: 'Firmness',     foodFix: ['salmon', 'avocado', 'bell-pepper'] },
  hd_pore:        { label: 'Pores',        foodFix: ['blueberries', 'tomatoes', 'garlic'] },
}

async function pollTask(taskId: string): Promise<any> {
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 2000))
    const d = await fetch(`/api/vto/skin/${taskId}`).then(r => r.json())
    if (d?.data?.task_status === 'success') return d.data.results
    if (d?.data?.task_status === 'error') throw new Error('Skin analysis failed')
  }
  throw new Error('Timed out')
}

export default function SkinPage() {
  const [status, setStatus] = useState<S>('idle')
  const [preview, setPreview] = useState<string | null>(null)
  const [scores, setScores] = useState<Record<string, number> | null>(null)
  const [overlay, setOverlay] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const analyze = async () => {
    if (!fileRef.current?.files?.[0]) return
    setStatus('uploading')
    try {
      const fd = new FormData()
      fd.append('file', fileRef.current.files[0])
      fd.append('api', 'skin-analysis')
      const { file_id } = await fetch('/api/vto/upload', { method: 'POST', body: fd }).then(r => r.json())
      if (!file_id) throw new Error('Upload failed')
      setStatus('processing')
      const taskData = await fetch('/api/vto/skin', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ src_file_id: file_id })
      }).then(r => r.json())
      const results = await pollTask(taskData?.data?.task_id)
      setScores(results?.scores ?? {})
      setOverlay(results?.overlay_url ?? results?.url ?? null)
      setStatus('done')
    } catch { setStatus('error') }
  }

  // Top 3 concerns (lowest scores = most concern)
  const topConcerns = scores
    ? Object.entries(scores).filter(([k]) => CONCERNS[k]).sort(([, a], [, b]) => (a as number) - (b as number)).slice(0, 3)
    : []

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '88px 32px 80px' }}>
        <Link href="/" style={{ display: 'inline-block', marginBottom: 24, color: 'var(--coral)', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>← Home</Link>
        <div style={{ marginBottom: 28 }}>
          <h1 className="h2" style={{ color: 'var(--charcoal)', marginBottom: 8 }}>AI Skin Check</h1>
          <p className="small" style={{ color: 'var(--slate)' }}>7-second scan · 11 concerns · Food fixes for each one</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div className="card" style={{ padding: 24, marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 4 }}>Upload a selfie</div>
              <div style={{ fontSize: 12, color: 'var(--slate)', marginBottom: 12 }}>Close-up · Good lighting · No glasses</div>
              <label style={{ cursor: 'pointer', display: 'block' }}>
                <input ref={fileRef} type="file" accept="image/jpeg,image/png" style={{ display: 'none' }}
                  onChange={e => { const f = e.target.files?.[0]; if (f) setPreview(URL.createObjectURL(f)) }} />
                <div style={{ border: `2px dashed ${preview ? 'var(--coral)' : 'var(--sand)'}`, borderRadius: 12, padding: 16, textAlign: 'center', background: preview ? 'rgba(255,107,74,0.03)' : 'var(--cream)', transition: 'all 0.15s' }}>
                  {preview
                    ? <img src={preview} alt="Selfie" style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 8 }} />
                    : <div style={{ padding: '20px 0', color: 'var(--slate)' }}><div style={{ fontSize: 32, marginBottom: 8 }}>🤳</div><div style={{ fontSize: 13 }}>Click to upload</div></div>
                  }
                </div>
              </label>
              <button onClick={analyze} disabled={!preview || status === 'uploading' || status === 'processing'} className="btn-primary"
                style={{ width: '100%', marginTop: 12, opacity: (!preview || status === 'uploading' || status === 'processing') ? 0.5 : 1 }}>
                {status === 'uploading' ? 'Uploading...' : status === 'processing' ? 'Analyzing...' : 'Analyze My Skin'}
              </button>
            </div>
          </div>

          <div>
            {status === 'idle' && (
              <div className="card" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', minHeight: 280 }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>✨</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 8 }}>Your skin results appear here</div>
                <div style={{ fontSize: 13, color: 'var(--slate)' }}>We'll show you exactly which foods in your kitchen fix each concern</div>
              </div>
            )}
            {(status === 'uploading' || status === 'processing') && (
              <div className="card" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 280 }}>
                <div style={{ width: 36, height: 36, border: '2px solid var(--mist)', borderTopColor: 'var(--coral)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', marginBottom: 16 }} />
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)' }}>{status === 'uploading' ? 'Uploading...' : 'Analyzing your skin...'}</div>
                <div style={{ fontSize: 12, color: 'var(--slate)', marginTop: 4 }}>Takes about 15 seconds</div>
              </div>
            )}
            {status === 'error' && (
              <div className="card" style={{ padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#dc2626', marginBottom: 8 }}>Something went wrong</div>
                <button onClick={() => setStatus('idle')} style={{ color: 'var(--coral)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600 }}>Try again</button>
              </div>
            )}
          </div>
        </div>

        {status === 'done' && scores && (
          <div className="anim-up" style={{ marginTop: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: overlay ? '200px 1fr' : '1fr', gap: 24, marginBottom: 28 }}>
              {overlay && <img src={overlay} alt="Skin overlay" style={{ width: 200, borderRadius: 16 }} />}
              <div className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 16 }}>Your skin scores</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {Object.entries(scores).filter(([k]) => CONCERNS[k]).map(([k, v]) => (
                    <div key={k}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--charcoal)' }}>{CONCERNS[k]?.label ?? k}</span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: (v as number) >= 75 ? 'var(--sage)' : (v as number) >= 50 ? 'var(--honey)' : 'var(--coral)' }}>{v as number}</span>
                      </div>
                      <div style={{ height: 5, background: 'var(--mist)', borderRadius: 99 }}>
                        <div style={{ height: '100%', width: `${v}%`, background: (v as number) >= 75 ? 'var(--sage)' : (v as number) >= 50 ? 'var(--honey)' : 'var(--coral)', borderRadius: 99, transition: 'width 0.8s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Food fixes for top concerns */}
            {topConcerns.length > 0 && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--charcoal)', marginBottom: 4 }}>Your top 3 concerns — fixed by food</div>
                <div style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 16 }}>These foods are probably already in your kitchen. Start eating them consistently.</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                  {topConcerns.map(([key, score]) => {
                    const concern = CONCERNS[key]
                    const fixes = concern.foodFix.map(id => foodsData.find(f => f.id === id)).filter(Boolean)
                    return (
                      <div key={key} className="card" style={{ padding: 20 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--charcoal)' }}>{concern.label}</span>
                          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--coral)' }}>{score as number}</span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--slate)', marginBottom: 12 }}>Eat these to improve:</div>
                        {fixes.map(food => food && (
                          <div key={food.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <span style={{ fontSize: 18 }}>{food.emoji}</span>
                            <div>
                              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--charcoal)' }}>{food.name}</div>
                              <div style={{ fontSize: 11, color: 'var(--sage)' }}>{food.nutrients[0]}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <Link href="/kitchen" className="btn-primary">Scan My Kitchen →</Link>
              <Link href="/meals" className="btn-secondary">Get Skin-Smart Meal Plan</Link>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
