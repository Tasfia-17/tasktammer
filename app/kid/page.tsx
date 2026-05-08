'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { KidAvatar } from '@/components/Avatars'
import questsData from '@/data/quests.json'

const RARITY_COLORS: Record<string,string> = { common:'#94a3b8', rare:'#60a5fa', epic:'#c084fc', legendary:'#fbbf24' }
const RARITY_GLOW: Record<string,string>   = { common:'rgba(148,163,184,0.15)', rare:'rgba(96,165,250,0.2)', epic:'rgba(192,132,252,0.25)', legendary:'rgba(251,191,36,0.3)' }
const LEVEL_TITLES = ['Rookie','Squire','Knight','Champion','Legend','Mythic','Godlike']

function Confetti() {
  const pieces = Array.from({ length: 24 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    color: ['#7c3aed','#ec4899','#fbbf24','#22c55e','#06b6d4','#f97316','#a78bfa'][i % 7],
    delay: `${Math.random() * 0.4}s`,
    dur: `${1.4 + Math.random() * 0.8}s`,
    size: 6 + Math.random() * 6,
  }))
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:200 }}>
      {pieces.map((p, i) => (
        <div key={i} style={{ position:'absolute', top:0, left:p.left, width:p.size, height:p.size, borderRadius: i%3===0?'50%':2, background:p.color, animation:`confetti ${p.dur} ${p.delay} ease-in forwards` }} />
      ))}
      <style>{`@keyframes confetti{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(720deg);opacity:0}}`}</style>
    </div>
  )
}

function LevelUpBanner({ level }: { level: number }) {
  return (
    <div style={{ position:'fixed', top:'50%', left:'50%', transform:'translate(-50%,-50%)', zIndex:150, textAlign:'center', pointerEvents:'none', animation:'pop 0.5s cubic-bezier(0.19,1,0.22,1) both' }}>
      <div style={{ fontSize:80 }}>🎉</div>
      <div style={{ fontSize:36, fontWeight:900, background:'linear-gradient(135deg,#fbbf24,#f97316)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', fontFamily:"'Nunito',sans-serif" }}>LEVEL UP!</div>
      <div style={{ fontSize:20, color:'white', fontWeight:700, fontFamily:"'Nunito',sans-serif" }}>Level {level} — {LEVEL_TITLES[Math.min(level-1,LEVEL_TITLES.length-1)]}</div>
      <style>{`@keyframes pop{0%{transform:translate(-50%,-50%) scale(0.5);opacity:0}70%{transform:translate(-50%,-50%) scale(1.1)}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}`}</style>
    </div>
  )
}

function KidContent() {
  const sp = useSearchParams()
  const kidName = sp.get('name') || 'Hero'
  const [quests, setQuests] = useState<any[]>([])
  const [xp, setXp] = useState(0)
  const [level, setLevel] = useState(1)
  const [completedIds, setCompletedIds] = useState<number[]>([])
  const [showConfetti, setShowConfetti] = useState(false)
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [arguing, setArguing] = useState<number|null>(null)
  const [argText, setArgText] = useState('')
  const [aiReply, setAiReply] = useState('')
  const [replyLoading, setReplyLoading] = useState(false)
  const [showShop, setShowShop] = useState(false)
  const [selectedReward, setSelectedReward] = useState<any>(null)
  const [family, setFamily] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'quests'|'achievements'|'leaderboard'>('quests')

  useEffect(() => {
    try {
      const f = JSON.parse(localStorage.getItem('tt_family') || 'null')
      setFamily(f)
      const allQ = JSON.parse(localStorage.getItem('tt_quests') || '[]')
      const myQ = allQ.filter((q: any) => !q.kid || q.kid === kidName)
      setQuests(myQ.length > 0 ? myQ : questsData.questTemplates.slice(0,6).map((q,i) => ({ ...q, id:i, kid:kidName, status:'active' })))
      const savedXp = parseInt(localStorage.getItem(`tt_xp_${kidName}`) || '0')
      const savedCompleted = JSON.parse(localStorage.getItem(`tt_completed_${kidName}`) || '[]')
      setXp(savedXp)
      setLevel(Math.floor(savedXp/100)+1)
      setCompletedIds(savedCompleted)
    } catch {}
  }, [kidName])

  const completeQuest = (quest: any) => {
    if (completedIds.includes(quest.id)) return
    const newXp = xp + quest.xp
    const newLevel = Math.floor(newXp/100)+1
    const leveled = newLevel > level
    setXp(newXp); setLevel(newLevel)
    const newCompleted = [...completedIds, quest.id]
    setCompletedIds(newCompleted)
    localStorage.setItem(`tt_xp_${kidName}`, String(newXp))
    localStorage.setItem(`tt_completed_${kidName}`, JSON.stringify(newCompleted))
    setShowConfetti(true); setTimeout(() => setShowConfetti(false), 2500)
    if (leveled) { setShowLevelUp(true); setTimeout(() => setShowLevelUp(false), 2500) }
  }

  const argue = async (quest: any) => {
    if (!argText.trim()) return
    setReplyLoading(true)
    const rules = family?.rules || ['Everyone helps, everyone benefits.']
    const res = await fetch('/api/ai/negotiate', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ argument:argText, rule:rules[0], xp:quest.xp, questTitle:quest.title }) }).then(r=>r.json())
    setAiReply(res.response); setReplyLoading(false); setArgText('')
  }

  const claimReward = (reward: any) => {
    if (xp < reward.cost) return
    const newXp = xp - reward.cost
    setXp(newXp); localStorage.setItem(`tt_xp_${kidName}`, String(newXp))
    setSelectedReward(null); setShowShop(false)
    setShowConfetti(true); setTimeout(() => setShowConfetti(false), 2500)
  }

  const availableRewards = questsData.rewards.filter(r => (family?.rewards || ['screen_30','dessert','bedtime']).includes(r.id))
  const xpInLevel = xp % 100
  const levelTitle = LEVEL_TITLES[Math.min(level-1, LEVEL_TITLES.length-1)]

  const ACHIEVEMENTS = [
    { emoji:'🌟', title:'First Quest',    desc:'Complete your first quest',  unlocked: completedIds.length >= 1 },
    { emoji:'🔥', title:'On Fire',        desc:'Complete 3 quests',          unlocked: completedIds.length >= 3 },
    { emoji:'⚡', title:'Speed Runner',   desc:'Complete 5 quests',          unlocked: completedIds.length >= 5 },
    { emoji:'🏆', title:'Champion',       desc:'Reach Level 3',              unlocked: level >= 3 },
    { emoji:'💎', title:'Diamond Hands',  desc:'Earn 200 XP total',          unlocked: xp >= 200 },
    { emoji:'🎯', title:'Streak Master',  desc:'3-day streak',               unlocked: false },
  ]

  const LEADERBOARD = [
    { name: kidName, xp, level },
    { name:'Emma', xp:180, level:2 },
    { name:'Jake', xp:140, level:2 },
    { name:'Mia',  xp:95,  level:1 },
  ].sort((a,b) => b.xp - a.xp)

  return (
    <div style={{ minHeight:'100vh', background:'var(--kid-bg)', color:'white', fontFamily:"'Inter',sans-serif" }}>
      {showConfetti && <Confetti />}
      {showLevelUp && <LevelUpBanner level={level} />}

      {/* Header */}
      <header style={{ background:'rgba(0,0,0,0.5)', backdropFilter:'blur(20px)', borderBottom:'1px solid rgba(255,255,255,0.06)', padding:'14px 24px', position:'sticky', top:0, zIndex:10 }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', alignItems:'center', gap:16 }}>
          <KidAvatar name={kidName} size={48} />
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
              <span style={{ fontSize:17, fontWeight:900, fontFamily:"'Nunito',sans-serif" }}>{kidName}</span>
              <span style={{ fontSize:11, fontWeight:800, padding:'2px 9px', borderRadius:999, background:'rgba(124,58,237,0.2)', border:'1px solid rgba(167,139,250,0.3)', color:'#a78bfa' }}>LVL {level} {levelTitle}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div className="xp-bar" style={{ flex:1, maxWidth:200 }}>
                <div className="xp-fill" style={{ '--w':`${xpInLevel}%` } as any} />
              </div>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.4)', whiteSpace:'nowrap' }}>{xpInLevel}/100 XP</span>
            </div>
          </div>
          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            <div style={{ textAlign:'center', padding:'8px 14px', borderRadius:12, background:'rgba(251,191,36,0.1)', border:'1px solid rgba(251,191,36,0.2)' }}>
              <div style={{ fontSize:18, fontWeight:900, color:'#fbbf24', fontFamily:"'Nunito',sans-serif" }}>{xp}</div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.4)' }}>Total XP</div>
            </div>
            <button onClick={() => setShowShop(true)} style={{ padding:'9px 18px', borderRadius:12, background:'linear-gradient(135deg,#fbbf24,#f97316)', color:'white', border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:800 }}>
              🏪 Shop
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'24px' }}>
        {/* Tabs */}
        <div style={{ display:'flex', gap:6, marginBottom:24 }}>
          {([['quests','⚔️ Quests'],['achievements','🏆 Achievements'],['leaderboard','👑 Leaderboard']] as const).map(([id,label]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              style={{ padding:'9px 20px', borderRadius:12, border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:800, background: activeTab===id ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : 'rgba(255,255,255,0.06)', color: activeTab===id ? 'white' : 'rgba(255,255,255,0.5)', transition:'all 0.2s' }}>
              {label}
            </button>
          ))}
        </div>

        {/* QUESTS */}
        {activeTab === 'quests' && (
          <>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:24 }}>
              {[
                { emoji:'⚔️', label:'Active',     value: quests.filter(q=>!completedIds.includes(q.id)).length, color:'#7c3aed' },
                { emoji:'✅', label:'Done Today', value: completedIds.length, color:'#22c55e' },
                { emoji:'⭐', label:'XP Earned',  value: xp, color:'#fbbf24' },
              ].map(s => (
                <div key={s.label} className="glass-dark" style={{ padding:'14px 18px', display:'flex', alignItems:'center', gap:12 }}>
                  <span style={{ fontSize:28 }}>{s.emoji}</span>
                  <div>
                    <div style={{ fontSize:24, fontWeight:900, color:s.color, fontFamily:"'Nunito',sans-serif" }}>{s.value}</div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:16 }}>
              {quests.map(q => {
                const done = completedIds.includes(q.id)
                const isArguing = arguing === q.id
                const rc = RARITY_COLORS[q.rarity] || '#94a3b8'
                const rg = RARITY_GLOW[q.rarity] || 'transparent'
                return (
                  <div key={q.id} className="quest-card" style={{ opacity:done?0.55:1, boxShadow:done?'none':`0 6px 28px ${rg}`, border:`1px solid ${done?'rgba(255,255,255,0.06)':rc+'44'}` }}>
                    <div style={{ height:3, background:`linear-gradient(90deg,transparent,${rc},transparent)` }} />
                    <div style={{ padding:20 }}>
                      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:12 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                          <div style={{ width:52, height:52, borderRadius:14, background:`${rc}22`, border:`1.5px solid ${rc}44`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26 }}>{q.emoji}</div>
                          <div>
                            <div style={{ fontSize:15, fontWeight:900, lineHeight:1.3, fontFamily:"'Nunito',sans-serif" }}>{q.title}</div>
                            <span className={`r-${q.rarity}`} style={{ fontSize:10, fontWeight:800, padding:'2px 7px', borderRadius:999, display:'inline-block', marginTop:3 }}>{q.rarity?.toUpperCase()}</span>
                          </div>
                        </div>
                        {done && <div style={{ fontSize:24 }}>✅</div>}
                      </div>
                      <p style={{ fontSize:13, color:'rgba(255,255,255,0.5)', lineHeight:1.6, marginBottom:14 }}>{q.desc}</p>
                      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, padding:'8px 12px', background:'rgba(251,191,36,0.08)', borderRadius:10, border:'1px solid rgba(251,191,36,0.15)' }}>
                        <span style={{ fontSize:16 }}>⭐</span>
                        <span style={{ fontSize:14, fontWeight:900, color:'#fbbf24', fontFamily:"'Nunito',sans-serif" }}>+{q.xp} XP</span>
                        <span style={{ fontSize:11, color:'rgba(255,255,255,0.3)', marginLeft:'auto' }}>≈ {Math.floor(q.xp/10)} min screen time</span>
                      </div>
                      {!done && (
                        <div style={{ display:'flex', gap:8 }}>
                          <button onClick={() => completeQuest(q)}
                            style={{ flex:1, padding:'11px 0', borderRadius:12, background:'linear-gradient(135deg,#22c55e,#06b6d4)', color:'white', border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:900, transition:'all 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.transform='scale(1.03)'}
                            onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}>
                            ⚔️ Quest Complete!
                          </button>
                          <button onClick={() => { setArguing(isArguing?null:q.id); setAiReply('') }}
                            style={{ padding:'11px 14px', borderRadius:12, background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.55)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontSize:13, fontWeight:600 }}>
                            🤔
                          </button>
                        </div>
                      )}
                      {isArguing && !done && (
                        <div style={{ marginTop:12, padding:14, background:'rgba(124,58,237,0.1)', borderRadius:12, border:'1px solid rgba(167,139,250,0.2)' }}>
                          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
                            <div style={{ width:28, height:28, borderRadius:'50%', background:'linear-gradient(135deg,#7c3aed,#ec4899)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14 }}>🤖</div>
                            <span style={{ fontSize:12, fontWeight:700, color:'#a78bfa' }}>Tell the AI why you disagree:</span>
                          </div>
                          <textarea value={argText} onChange={e => setArgText(e.target.value)} placeholder="This is unfair because..." rows={2}
                            style={{ width:'100%', padding:'9px 12px', borderRadius:10, border:'1px solid rgba(124,58,237,0.3)', background:'rgba(0,0,0,0.3)', color:'white', fontSize:13, fontFamily:"'Inter',sans-serif", resize:'none', outline:'none' }} />
                          <button onClick={() => argue(q)} disabled={replyLoading || !argText.trim()}
                            style={{ marginTop:8, width:'100%', padding:'9px 0', borderRadius:10, background:'#7c3aed', color:'white', border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:800, opacity:replyLoading?0.6:1 }}>
                            {replyLoading ? '🤖 Thinking...' : 'Submit Argument'}
                          </button>
                          {aiReply && (
                            <div style={{ marginTop:10, padding:'10px 14px', background:'rgba(0,0,0,0.4)', borderRadius:10, fontSize:13, color:'rgba(255,255,255,0.8)', lineHeight:1.6, borderLeft:'3px solid #7c3aed' }}>
                              🤖 {aiReply}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* ACHIEVEMENTS */}
        {activeTab === 'achievements' && (
          <div>
            <div style={{ marginBottom:20 }}>
              <h2 style={{ fontSize:22, fontWeight:900, fontFamily:"'Nunito',sans-serif", marginBottom:4 }}>🏆 Achievements</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.4)' }}>{ACHIEVEMENTS.filter(a=>a.unlocked).length}/{ACHIEVEMENTS.length} unlocked</p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:14 }}>
              {ACHIEVEMENTS.map(a => (
                <div key={a.title} className="quest-card" style={{ padding:20, opacity:a.unlocked?1:0.4, border:a.unlocked?'1px solid rgba(251,191,36,0.3)':'1px solid var(--kid-border)', boxShadow:a.unlocked?'0 4px 20px rgba(251,191,36,0.15)':'none' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                    <div style={{ width:56, height:56, borderRadius:16, background:a.unlocked?'rgba(251,191,36,0.15)':'rgba(255,255,255,0.05)', border:a.unlocked?'2px solid rgba(251,191,36,0.4)':'2px solid rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, filter:a.unlocked?'none':'grayscale(1)' }}>
                      {a.emoji}
                    </div>
                    <div>
                      <div style={{ fontSize:15, fontWeight:900, fontFamily:"'Nunito',sans-serif", color:a.unlocked?'white':'rgba(255,255,255,0.4)' }}>{a.title}</div>
                      <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', marginTop:2 }}>{a.desc}</div>
                      {a.unlocked && <div style={{ fontSize:11, fontWeight:800, color:'#fbbf24', marginTop:4 }}>✓ UNLOCKED</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LEADERBOARD */}
        {activeTab === 'leaderboard' && (
          <div>
            <div style={{ marginBottom:20 }}>
              <h2 style={{ fontSize:22, fontWeight:900, fontFamily:"'Nunito',sans-serif", marginBottom:4 }}>👑 Family Leaderboard</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.4)' }}>Who's the top quester this week?</p>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {LEADERBOARD.map((p,i) => (
                <div key={p.name} className="quest-card" style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:16, border:p.name===kidName?'1px solid rgba(124,58,237,0.4)':'1px solid var(--kid-border)', background:p.name===kidName?'rgba(124,58,237,0.1)':'var(--kid-card)' }}>
                  <div style={{ fontSize:24, fontWeight:900, color:i===0?'#fbbf24':i===1?'#94a3b8':i===2?'#f97316':'rgba(255,255,255,0.3)', width:32, textAlign:'center', fontFamily:"'Nunito',sans-serif" }}>
                    {i===0?'🥇':i===1?'🥈':i===2?'🥉':`#${i+1}`}
                  </div>
                  <KidAvatar name={p.name} size={44} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:16, fontWeight:900, fontFamily:"'Nunito',sans-serif" }}>{p.name}{p.name===kidName?' (You)':''}</div>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>Level {p.level} · {LEVEL_TITLES[Math.min(p.level-1,LEVEL_TITLES.length-1)]}</div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    <div style={{ fontSize:22, fontWeight:900, color:'#fbbf24', fontFamily:"'Nunito',sans-serif" }}>{p.xp}</div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)' }}>XP</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Reward Shop Modal */}
      {showShop && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', backdropFilter:'blur(10px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:50, padding:24 }} onClick={() => setShowShop(false)}>
          <div className="glass-dark" style={{ maxWidth:500, width:'100%', padding:32, borderRadius:24 }} onClick={e => e.stopPropagation()}>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
              <span style={{ fontSize:32 }}>🏪</span>
              <div>
                <div style={{ fontSize:22, fontWeight:900, fontFamily:"'Nunito',sans-serif" }}>Reward Shop</div>
                <div style={{ fontSize:14, color:'rgba(255,255,255,0.5)' }}>You have <strong style={{ color:'#fbbf24' }}>{xp} XP</strong></div>
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:20 }}>
              {availableRewards.map(r => {
                const can = xp >= r.cost
                const sel = selectedReward?.id === r.id
                return (
                  <button key={r.id} onClick={() => can && setSelectedReward(sel?null:r)}
                    style={{ padding:16, borderRadius:14, border:`1.5px solid ${sel?'#fbbf24':'rgba(255,255,255,0.1)'}`, background:sel?'rgba(251,191,36,0.12)':'rgba(255,255,255,0.04)', cursor:can?'pointer':'not-allowed', textAlign:'left', fontFamily:"'Inter',sans-serif", opacity:can?1:0.35, transition:'all 0.15s' }}>
                    <div style={{ fontSize:28, marginBottom:8 }}>{r.emoji}</div>
                    <div style={{ fontSize:13, fontWeight:700, color:'white', marginBottom:4 }}>{r.label}</div>
                    <div style={{ fontSize:13, fontWeight:900, color:'#fbbf24', fontFamily:"'Nunito',sans-serif" }}>{r.cost} XP</div>
                  </button>
                )
              })}
            </div>
            {selectedReward && (
              <button onClick={() => claimReward(selectedReward)}
                style={{ width:'100%', padding:'14px 0', borderRadius:14, background:'linear-gradient(135deg,#fbbf24,#f97316)', color:'white', border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:16, fontWeight:900, marginBottom:10 }}>
                🎉 Claim: {selectedReward.label}!
              </button>
            )}
            <button onClick={() => setShowShop(false)} style={{ width:'100%', padding:'11px 0', borderRadius:12, background:'transparent', color:'rgba(255,255,255,0.4)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontFamily:"'Inter',sans-serif", fontSize:14 }}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function KidPage() {
  return <Suspense fallback={<div style={{ minHeight:'100vh', background:'var(--kid-bg)' }} />}><KidContent /></Suspense>
}
