'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MomAvatar, KidAvatar } from '@/components/Avatars'
import questsData from '@/data/quests.json'

type Tab = 'overview' | 'quests' | 'schedule' | 'rules' | 'rewards' | 'history' | 'report'

const HISTORY = [
  { date:'Today', entries:[
    { kid:'Emma', quest:'Defeat the Dust Bunnies', xp:50, emoji:'🌪️', time:'3:45 PM' },
    { kid:'Jake', quest:'The Great Dish Dragon',   xp:40, emoji:'🐉', time:'5:12 PM' },
    { kid:'Emma', quest:'Banish the Stinky Goblin',xp:30, emoji:'🗑️', time:'6:30 PM' },
  ]},
  { date:'Yesterday', entries:[
    { kid:'Jake', quest:'Tame the Chaos Chamber',  xp:45, emoji:'🛏️', time:'4:00 PM' },
    { kid:'Emma', quest:'The Knowledge Dungeon',   xp:90, emoji:'📚', time:'7:00 PM' },
  ]},
  { date:'2 days ago', entries:[
    { kid:'Emma', quest:'Mount Laundry Expedition', xp:60, emoji:'🏔️', time:'2:00 PM' },
    { kid:'Jake', quest:'The Weed Witch\'s Curse',  xp:70, emoji:'🌿', time:'11:00 AM' },
  ]},
]

const WEEK_DATA = [
  { day:'Mon', total:130 },{ day:'Tue', total:130 },{ day:'Wed', total:45 },
  { day:'Thu', total:210 },{ day:'Fri', total:200 },{ day:'Sat', total:85 },{ day:'Sun', total:70 },
]

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

const TABS: { id:Tab; emoji:string; label:string }[] = [
  { id:'overview',  emoji:'🏠', label:'Overview'  },
  { id:'quests',    emoji:'⚔️', label:'Assign'    },
  { id:'schedule',  emoji:'📅', label:'Schedule'  },
  { id:'rules',     emoji:'📋', label:'Rules'     },
  { id:'rewards',   emoji:'🏆', label:'Rewards'   },
  { id:'history',   emoji:'📜', label:'History'   },
  { id:'report',    emoji:'📊', label:'Report'    },
]

const glass = { padding:20, borderRadius:20, background:'rgba(255,255,255,0.07)', backdropFilter:'blur(16px)', border:'1px solid rgba(255,255,255,0.1)' } as const
const inp: React.CSSProperties = { padding:'10px 14px', borderRadius:10, border:'1px solid rgba(255,255,255,0.2)', background:'rgba(255,255,255,0.1)', color:'white', fontSize:14, fontFamily:"'Inter',sans-serif", outline:'none', width:'100%' }

export default function MomPage() {
  const [tab, setTab] = useState<Tab>('overview')
  const [family, setFamily] = useState<any>(null)
  const [quests, setQuests] = useState<any[]>([])
  const [newChore, setNewChore] = useState('vacuum')
  const [newKid, setNewKid] = useState('')
  const [generating, setGenerating] = useState(false)

  // Schedule state
  const [schedule, setSchedule] = useState<{ chore:string; kid:string; days:string[]; xp:number }[]>([
    { chore:'dishes',  kid:'Emma', days:['Mon','Wed','Fri'], xp:40 },
    { chore:'vacuum',  kid:'Jake', days:['Tue','Sat'],       xp:50 },
    { chore:'trash',   kid:'Emma', days:['Mon','Thu'],       xp:30 },
    { chore:'bedroom', kid:'Jake', days:['Sun'],             xp:45 },
  ])
  const [newSched, setNewSched] = useState({ chore:'laundry', kid:'', days:[] as string[], xp:50 })

  // Rules state
  const [rules, setRules] = useState<string[]>([])
  const [newRule, setNewRule] = useState('')

  // Rewards state — pending claims
  const [pendingClaims, setPendingClaims] = useState([
    { kid:'Emma', reward:'30 min screen time', emoji:'📱', cost:50, time:'4:20 PM' },
    { kid:'Jake', reward:'Choose tonight\'s dessert', emoji:'🍦', cost:60, time:'6:00 PM' },
  ])
  const [rewardMenu, setRewardMenu] = useState(questsData.rewards)

  useEffect(() => {
    try {
      const f = JSON.parse(localStorage.getItem('tt_family') || 'null')
      setFamily(f)
      setQuests(JSON.parse(localStorage.getItem('tt_quests') || '[]'))
      setRules(f?.rules || ['Everyone helps, everyone benefits.','No screen time until quests are done.','Arguing makes the quest harder, not easier.'])
    } catch {}
  }, [])

  const generateQuest = async () => {
    setGenerating(true)
    const res = await fetch('/api/ai/quest', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ chore:newChore, kidName:newKid }) }).then(r=>r.json())
    const quest = { ...res, id:Date.now(), kid:newKid, chore:newChore, status:'active', createdAt:new Date().toISOString() }
    const updated = [...quests, quest]
    setQuests(updated)
    localStorage.setItem('tt_quests', JSON.stringify(updated))
    setGenerating(false)
  }

  const deleteQuest = (id:number) => {
    const updated = quests.filter(q => q.id !== id)
    setQuests(updated)
    localStorage.setItem('tt_quests', JSON.stringify(updated))
  }

  const saveRules = () => {
    const f = { ...family, rules }
    localStorage.setItem('tt_family', JSON.stringify(f))
    setFamily(f)
  }

  const approveClaim = (i:number) => setPendingClaims(p => p.filter((_,idx) => idx !== i))
  const denyClaim   = (i:number) => setPendingClaims(p => p.filter((_,idx) => idx !== i))

  const addSchedule = () => {
    if (!newSched.chore || newSched.days.length === 0) return
    setSchedule(p => [...p, { ...newSched }])
    setNewSched({ chore:'laundry', kid:'', days:[], xp:50 })
  }

  const toggleSchedDay = (day:string) => setNewSched(p => ({ ...p, days: p.days.includes(day) ? p.days.filter(d=>d!==day) : [...p.days, day] }))

  const totalXpToday = HISTORY[0].entries.reduce((s,e) => s+e.xp, 0)
  const maxWeek = Math.max(...WEEK_DATA.map(d=>d.total))

  return (
    <div style={{ minHeight:'100vh', fontFamily:"'Inter',sans-serif", position:'relative', overflow:'hidden' }}>
      {/* Dreamy background */}
      <div style={{ position:'fixed', inset:0, zIndex:0, background:`radial-gradient(ellipse at 20% 20%, rgba(168,85,247,0.35) 0, transparent 50%), radial-gradient(ellipse at 80% 10%, rgba(236,72,153,0.3) 0, transparent 45%), radial-gradient(ellipse at 60% 80%, rgba(99,102,241,0.3) 0, transparent 50%), radial-gradient(ellipse at 10% 80%, rgba(6,182,212,0.2) 0, transparent 45%), linear-gradient(135deg,#1e1035 0%,#0f0a2e 50%,#1a0a2e 100%)` }} />
      <div style={{ position:'fixed', top:'15%', left:'8%',  width:300, height:300, borderRadius:'50%', background:'rgba(168,85,247,0.12)', filter:'blur(60px)', pointerEvents:'none', zIndex:0 }} />
      <div style={{ position:'fixed', top:'60%', right:'5%', width:250, height:250, borderRadius:'50%', background:'rgba(236,72,153,0.1)',  filter:'blur(50px)', pointerEvents:'none', zIndex:0 }} />

      <div style={{ position:'relative', zIndex:1, display:'flex', minHeight:'100vh' }}>
        {/* Sidebar */}
        <aside style={{ width:210, display:'flex', flexDirection:'column', padding:'24px 12px', gap:2, background:'rgba(255,255,255,0.04)', backdropFilter:'blur(20px)', borderRight:'1px solid rgba(255,255,255,0.08)', flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', marginBottom:20 }}>
            <div style={{ position:'relative' }}>
              <MomAvatar size={44} />
              <div style={{ position:'absolute', bottom:-2, right:-2, width:14, height:14, borderRadius:'50%', background:'#22c55e', border:'2px solid rgba(0,0,0,0.3)' }} />
            </div>
            <div>
              <div style={{ fontSize:14, fontWeight:600, color:'white' }}>{family?.momName || 'Mom'} 👑</div>
              <div style={{ fontSize:11, color:'rgba(255,255,255,0.45)' }}>Quest Commander</div>
            </div>
          </div>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:12, border:'none', cursor:'pointer', textAlign:'left', fontFamily:"'Inter',sans-serif", fontSize:14, fontWeight:tab===t.id?600:400, background:tab===t.id?'rgba(255,255,255,0.12)':'transparent', color:tab===t.id?'white':'rgba(255,255,255,0.5)', transition:'all 0.15s' }}>
              <span style={{ fontSize:16 }}>{t.emoji}</span>{t.label}
              {t.id==='rewards' && pendingClaims.length > 0 && <span style={{ marginLeft:'auto', background:'#ef4444', color:'white', fontSize:10, fontWeight:700, padding:'1px 6px', borderRadius:999 }}>{pendingClaims.length}</span>}
            </button>
          ))}
          <div style={{ flex:1 }} />
          <div style={{ padding:'12px', borderRadius:14, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em', marginBottom:10 }}>QUESTERS</div>
            {(family?.kids || [{name:'Emma'},{name:'Jake'}]).map((k:any) => (
              <Link key={k.name} href={`/kid?name=${encodeURIComponent(k.name)}`}
                style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8, textDecoration:'none', padding:'6px 8px', borderRadius:8, transition:'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                <KidAvatar name={k.name} size={28} />
                <span style={{ fontSize:13, fontWeight:500, color:'rgba(255,255,255,0.7)' }}>{k.name}</span>
                <span style={{ marginLeft:'auto', fontSize:11, color:'rgba(255,255,255,0.3)' }}>→</span>
              </Link>
            ))}
          </div>
        </aside>

        <main style={{ flex:1, overflowY:'auto', padding:'32px' }}>

          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="anim-up">
              <h1 style={{ fontSize:28, fontWeight:700, color:'white', marginBottom:4, letterSpacing:'-0.5px' }}>Good morning{family?.momName?`, ${family.momName}`:''} ✨</h1>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.5)', marginBottom:24 }}>Here's your family's quest realm today.</p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 }}>
                {[
                  { emoji:'⚔️', label:'Active Quests',  value:quests.filter(q=>q.status==='active').length, color:'#a78bfa' },
                  { emoji:'✅', label:'Done Today',      value:HISTORY[0].entries.length, color:'#4ade80' },
                  { emoji:'⭐', label:'XP Today',        value:totalXpToday, color:'#fbbf24' },
                  { emoji:'🔔', label:'Pending Claims',  value:pendingClaims.length, color:'#f87171' },
                ].map(s => (
                  <div key={s.label} style={{ ...glass, padding:'18px 16px' }}>
                    <div style={{ fontSize:24, marginBottom:8 }}>{s.emoji}</div>
                    <div style={{ fontSize:26, fontWeight:700, color:s.color, marginBottom:2 }}>{s.value}</div>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.45)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                <div style={glass}>
                  <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:16 }}>WEEKLY XP</div>
                  <div style={{ display:'flex', alignItems:'flex-end', gap:6, height:80 }}>
                    {WEEK_DATA.map((d,i) => {
                      const h = Math.max(4,(d.total/maxWeek)*72)
                      const isToday = i===4
                      return (
                        <div key={d.day} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                          {isToday && <div style={{ fontSize:10, fontWeight:700, color:'#fbbf24' }}>{d.total}</div>}
                          <div style={{ width:'100%', borderRadius:6, height:h, background:isToday?'linear-gradient(180deg,#a78bfa,#7c3aed)':'rgba(255,255,255,0.15)' }} />
                          <div style={{ fontSize:10, color:'rgba(255,255,255,0.4)', fontWeight:500 }}>{d.day}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div style={glass}>
                  <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:16 }}>QUESTERS</div>
                  {(family?.kids || [{name:'Emma'},{name:'Jake'}]).map((k:any) => {
                    const xp = typeof window!=='undefined'?parseInt(localStorage.getItem(`tt_xp_${k.name}`)||'0'):0
                    return (
                      <div key={k.name} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
                        <KidAvatar name={k.name} size={40} />
                        <div style={{ flex:1 }}>
                          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                            <span style={{ fontSize:14, fontWeight:600, color:'white' }}>{k.name}</span>
                            <span style={{ fontSize:12, color:'#fbbf24', fontWeight:600 }}>Lv.{Math.floor(xp/100)+1}</span>
                          </div>
                          <div style={{ height:6, background:'rgba(255,255,255,0.1)', borderRadius:99 }}>
                            <div style={{ height:'100%', width:`${xp%100}%`, background:'linear-gradient(90deg,#a78bfa,#ec4899)', borderRadius:99 }} />
                          </div>
                          <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)', marginTop:2 }}>{xp} XP total</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              {pendingClaims.length > 0 && (
                <div style={{ ...glass, borderColor:'rgba(248,113,113,0.3)' }}>
                  <div style={{ fontSize:12, fontWeight:600, color:'#f87171', letterSpacing:'0.08em', marginBottom:14 }}>🔔 PENDING REWARD CLAIMS</div>
                  {pendingClaims.map((c,i) => (
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom:i<pendingClaims.length-1?'1px solid rgba(255,255,255,0.06)':'none' }}>
                      <span style={{ fontSize:22 }}>{c.emoji}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:14, fontWeight:500, color:'white' }}>{c.kid} wants: {c.reward}</div>
                        <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>{c.cost} XP · {c.time}</div>
                      </div>
                      <button onClick={() => approveClaim(i)} style={{ padding:'6px 14px', borderRadius:8, background:'rgba(74,222,128,0.15)', border:'1px solid rgba(74,222,128,0.3)', color:'#4ade80', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:"'Inter',sans-serif", marginRight:6 }}>✓ Approve</button>
                      <button onClick={() => denyClaim(i)}    style={{ padding:'6px 14px', borderRadius:8, background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.2)', color:'#f87171', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:"'Inter',sans-serif" }}>✕ Deny</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ASSIGN QUESTS */}
          {tab === 'quests' && (
            <div className="anim-up">
              <h2 style={{ fontSize:24, fontWeight:700, color:'white', marginBottom:24, letterSpacing:'-0.4px' }}>⚔️ Assign a Quest</h2>
              <div style={{ ...glass, maxWidth:480, marginBottom:24 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                  <div>
                    <label style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', display:'block', marginBottom:6 }}>CHORE TYPE</label>
                    <select value={newChore} onChange={e=>setNewChore(e.target.value)} style={{ ...inp, cursor:'pointer' }}>
                      {['vacuum','dishes','laundry','trash','bedroom','bathroom','garden','cooking','pet','homework','groceries','windows'].map(c=><option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', display:'block', marginBottom:6 }}>ASSIGN TO</label>
                    <select value={newKid} onChange={e=>setNewKid(e.target.value)} style={{ ...inp, cursor:'pointer' }}>
                      <option value="">Anyone</option>
                      {(family?.kids||[]).map((k:any)=><option key={k.name} value={k.name}>{k.name}</option>)}
                    </select>
                  </div>
                  <button onClick={generateQuest} disabled={generating} style={{ padding:'13px 0', borderRadius:12, background:'linear-gradient(135deg,#7c3aed,#ec4899)', color:'white', fontSize:15, fontWeight:600, border:'none', cursor:'pointer', fontFamily:"'Inter',sans-serif", opacity:generating?0.6:1, boxShadow:'0 4px 20px rgba(124,58,237,0.4)' }}>
                    {generating?'⚔️ Generating...':'⚔️ Generate Quest'}
                  </button>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:12 }}>
                {quests.map((q,i) => (
                  <div key={i} style={{ ...glass, padding:18, position:'relative' }}>
                    <button onClick={() => deleteQuest(q.id)} style={{ position:'absolute', top:12, right:12, background:'rgba(248,113,113,0.15)', border:'1px solid rgba(248,113,113,0.2)', color:'#f87171', borderRadius:8, padding:'3px 8px', fontSize:12, cursor:'pointer', fontFamily:"'Inter',sans-serif" }}>✕</button>
                    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                      <span style={{ fontSize:24 }}>{q.emoji}</span>
                      <div>
                        <div style={{ fontSize:14, fontWeight:600, color:'white' }}>{q.title}</div>
                        <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)' }}>{q.kid||'Unassigned'}</div>
                      </div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <span style={{ fontSize:13, fontWeight:700, color:'#fbbf24' }}>+{q.xp} XP</span>
                      <span className={`r-${q.rarity}`} style={{ fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:999 }}>{q.rarity?.toUpperCase()}</span>
                    </div>
                  </div>
                ))}
                {quests.length===0 && <div style={{ fontSize:14, color:'rgba(255,255,255,0.4)', padding:'20px 0' }}>No quests yet. Generate your first one!</div>}
              </div>
            </div>
          )}

          {/* SCHEDULE */}
          {tab === 'schedule' && (
            <div className="anim-up">
              <h2 style={{ fontSize:24, fontWeight:700, color:'white', marginBottom:8, letterSpacing:'-0.4px' }}>📅 Recurring Schedule</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginBottom:24 }}>Set quests that auto-generate on specific days every week.</p>
              {/* Weekly grid */}
              <div style={{ ...glass, marginBottom:20, overflowX:'auto' }}>
                <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:16 }}>THIS WEEK</div>
                <div style={{ display:'grid', gridTemplateColumns:`120px repeat(7,1fr)`, gap:4, minWidth:600 }}>
                  <div />
                  {DAYS.map(d => <div key={d} style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.5)', textAlign:'center', padding:'4px 0' }}>{d}</div>)}
                  {schedule.map((s,i) => (
                    <>
                      <div key={`label-${i}`} style={{ fontSize:13, fontWeight:500, color:'white', display:'flex', alignItems:'center', gap:6 }}>
                        <KidAvatar name={s.kid||'Emma'} size={20} />
                        <span style={{ fontSize:12 }}>{s.chore}</span>
                      </div>
                      {DAYS.map(d => (
                        <div key={d} style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'4px 2px' }}>
                          {s.days.includes(d)
                            ? <div style={{ width:28, height:28, borderRadius:8, background:'rgba(167,139,250,0.3)', border:'1px solid rgba(167,139,250,0.4)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12 }}>⚔️</div>
                            : <div style={{ width:28, height:28, borderRadius:8, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }} />
                          }
                        </div>
                      ))}
                    </>
                  ))}
                </div>
              </div>
              {/* Add recurring */}
              <div style={{ ...glass, maxWidth:520 }}>
                <div style={{ fontSize:14, fontWeight:600, color:'white', marginBottom:16 }}>Add recurring quest</div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 }}>
                  <div>
                    <label style={{ fontSize:11, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', display:'block', marginBottom:6 }}>CHORE</label>
                    <select value={newSched.chore} onChange={e=>setNewSched(p=>({...p,chore:e.target.value}))} style={{ ...inp, cursor:'pointer' }}>
                      {['vacuum','dishes','laundry','trash','bedroom','bathroom','garden','cooking','pet','homework'].map(c=><option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize:11, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', display:'block', marginBottom:6 }}>KID</label>
                    <select value={newSched.kid} onChange={e=>setNewSched(p=>({...p,kid:e.target.value}))} style={{ ...inp, cursor:'pointer' }}>
                      <option value="">Anyone</option>
                      {(family?.kids||[]).map((k:any)=><option key={k.name} value={k.name}>{k.name}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom:14 }}>
                  <label style={{ fontSize:11, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', display:'block', marginBottom:8 }}>DAYS</label>
                  <div style={{ display:'flex', gap:6 }}>
                    {DAYS.map(d => {
                      const on = newSched.days.includes(d)
                      return <button key={d} onClick={()=>toggleSchedDay(d)} style={{ width:40, height:40, borderRadius:10, border:`1px solid ${on?'rgba(167,139,250,0.5)':'rgba(255,255,255,0.15)'}`, background:on?'rgba(167,139,250,0.2)':'transparent', color:on?'#a78bfa':'rgba(255,255,255,0.5)', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:"'Inter',sans-serif", transition:'all 0.15s' }}>{d.slice(0,2)}</button>
                    })}
                  </div>
                </div>
                <button onClick={addSchedule} disabled={newSched.days.length===0} style={{ width:'100%', padding:'11px 0', borderRadius:10, background:'rgba(167,139,250,0.2)', border:'1px solid rgba(167,139,250,0.3)', color:'#a78bfa', fontSize:14, fontWeight:600, cursor:'pointer', fontFamily:"'Inter',sans-serif", opacity:newSched.days.length===0?0.4:1 }}>
                  + Add to Schedule
                </button>
              </div>
            </div>
          )}

          {/* RULES */}
          {tab === 'rules' && (
            <div className="anim-up">
              <h2 style={{ fontSize:24, fontWeight:700, color:'white', marginBottom:8, letterSpacing:'-0.4px' }}>📋 House Rules</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginBottom:24 }}>The AI uses these rules when kids argue. Edit anytime — changes take effect immediately.</p>
              <div style={{ ...glass, maxWidth:560, marginBottom:16 }}>
                <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:16 }}>CURRENT RULES</div>
                {rules.map((r,i) => (
                  <div key={i} style={{ display:'flex', gap:8, marginBottom:10 }}>
                    <div style={{ width:24, height:24, borderRadius:6, background:'rgba(167,139,250,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, color:'#a78bfa', fontWeight:700, flexShrink:0, marginTop:8 }}>{i+1}</div>
                    <input value={r} onChange={e=>setRules(p=>p.map((x,idx)=>idx===i?e.target.value:x))} style={{ ...inp, flex:1 }} />
                    <button onClick={()=>setRules(p=>p.filter((_,idx)=>idx!==i))} style={{ padding:'8px 10px', borderRadius:8, background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.2)', color:'#f87171', cursor:'pointer', fontFamily:"'Inter',sans-serif", fontSize:13, flexShrink:0 }}>✕</button>
                  </div>
                ))}
                <div style={{ display:'flex', gap:8, marginTop:4 }}>
                  <input value={newRule} onChange={e=>setNewRule(e.target.value)} placeholder="Add a new rule..." style={{ ...inp, flex:1 }}
                    onKeyDown={e=>{ if(e.key==='Enter'&&newRule.trim()){ setRules(p=>[...p,newRule.trim()]); setNewRule('') }}} />
                  <button onClick={()=>{ if(newRule.trim()){ setRules(p=>[...p,newRule.trim()]); setNewRule('') }}} style={{ padding:'8px 14px', borderRadius:8, background:'rgba(167,139,250,0.2)', border:'1px solid rgba(167,139,250,0.3)', color:'#a78bfa', cursor:'pointer', fontFamily:"'Inter',sans-serif", fontSize:13, fontWeight:600, flexShrink:0 }}>+ Add</button>
                </div>
              </div>
              <button onClick={saveRules} style={{ padding:'12px 28px', borderRadius:12, background:'linear-gradient(135deg,#7c3aed,#ec4899)', color:'white', fontSize:14, fontWeight:600, border:'none', cursor:'pointer', fontFamily:"'Inter',sans-serif", boxShadow:'0 4px 20px rgba(124,58,237,0.4)' }}>
                💾 Save Rules
              </button>
              <div style={{ marginTop:20, ...glass, maxWidth:560 }}>
                <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:12 }}>HOW THE AI USES THESE</div>
                <div style={{ padding:14, background:'rgba(124,58,237,0.1)', borderRadius:12, border:'1px solid rgba(167,139,250,0.2)' }}>
                  <div style={{ fontSize:13, color:'rgba(255,255,255,0.6)', lineHeight:1.6 }}>
                    When a kid argues — "This is unfair!" — the AI picks the most relevant rule and responds calmly. Example: <em style={{ color:'#a78bfa' }}>"Mom's rule: {rules[0] || 'Everyone helps, everyone benefits.'} You've got this!"</em>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* REWARDS */}
          {tab === 'rewards' && (
            <div className="anim-up">
              <h2 style={{ fontSize:24, fontWeight:700, color:'white', marginBottom:8, letterSpacing:'-0.4px' }}>🏆 Reward Manager</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginBottom:24 }}>Approve or deny reward claims. Manage what's on the menu.</p>
              {pendingClaims.length > 0 && (
                <div style={{ ...glass, marginBottom:20, borderColor:'rgba(248,113,113,0.3)' }}>
                  <div style={{ fontSize:12, fontWeight:600, color:'#f87171', letterSpacing:'0.08em', marginBottom:14 }}>🔔 PENDING CLAIMS ({pendingClaims.length})</div>
                  {pendingClaims.map((c,i) => (
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:i<pendingClaims.length-1?'1px solid rgba(255,255,255,0.06)':'none' }}>
                      <div style={{ width:44, height:44, borderRadius:12, background:'rgba(251,191,36,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>{c.emoji}</div>
                      <KidAvatar name={c.kid} size={36} />
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:14, fontWeight:600, color:'white' }}>{c.kid} wants: <strong>{c.reward}</strong></div>
                        <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>{c.cost} XP · Claimed at {c.time}</div>
                      </div>
                      <div style={{ display:'flex', gap:8 }}>
                        <button onClick={()=>approveClaim(i)} style={{ padding:'8px 18px', borderRadius:10, background:'rgba(74,222,128,0.15)', border:'1px solid rgba(74,222,128,0.3)', color:'#4ade80', fontSize:14, fontWeight:600, cursor:'pointer', fontFamily:"'Inter',sans-serif" }}>✓ Approve</button>
                        <button onClick={()=>denyClaim(i)}    style={{ padding:'8px 18px', borderRadius:10, background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.2)', color:'#f87171', fontSize:14, fontWeight:600, cursor:'pointer', fontFamily:"'Inter',sans-serif" }}>✕ Deny</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {pendingClaims.length === 0 && (
                <div style={{ ...glass, marginBottom:20, textAlign:'center', padding:32 }}>
                  <div style={{ fontSize:32, marginBottom:8 }}>✅</div>
                  <div style={{ fontSize:14, color:'rgba(255,255,255,0.5)' }}>No pending claims right now.</div>
                </div>
              )}
              <div style={glass}>
                <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:16 }}>REWARD MENU</div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:10 }}>
                  {rewardMenu.map(r => (
                    <div key={r.id} style={{ padding:'14px', borderRadius:14, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', gap:12 }}>
                      <span style={{ fontSize:24 }}>{r.emoji}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, fontWeight:600, color:'white' }}>{r.label}</div>
                        <div style={{ fontSize:12, fontWeight:700, color:'#fbbf24' }}>{r.cost} XP</div>
                      </div>
                      <button onClick={()=>setRewardMenu(p=>p.filter(x=>x.id!==r.id))} style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.2)', color:'#f87171', borderRadius:6, padding:'3px 7px', fontSize:11, cursor:'pointer', fontFamily:"'Inter',sans-serif" }}>✕</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HISTORY */}
          {tab === 'history' && (
            <div className="anim-up">
              <h2 style={{ fontSize:24, fontWeight:700, color:'white', marginBottom:8, letterSpacing:'-0.4px' }}>📜 Quest History</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginBottom:24 }}>Every quest your family has completed.</p>
              {HISTORY.map((day,di) => (
                <div key={di} style={{ marginBottom:24 }}>
                  <div style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em', marginBottom:12 }}>{day.date.toUpperCase()}</div>
                  <div style={{ padding:4, borderRadius:20, background:'rgba(255,255,255,0.05)', backdropFilter:'blur(12px)', border:'1px solid rgba(255,255,255,0.08)' }}>
                    {day.entries.map((e,i) => (
                      <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', borderRadius:16, transition:'background 0.15s' }}
                        onMouseEnter={ev=>ev.currentTarget.style.background='rgba(255,255,255,0.05)'}
                        onMouseLeave={ev=>ev.currentTarget.style.background='transparent'}>
                        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>{e.emoji}</div>
                        <KidAvatar name={e.kid} size={32} />
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:14, fontWeight:500, color:'white' }}>{e.quest}</div>
                          <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>{e.kid} · {e.time}</div>
                        </div>
                        <div style={{ textAlign:'right' }}>
                          <div style={{ fontSize:14, fontWeight:700, color:'#fbbf24' }}>+{e.xp} XP</div>
                          <div style={{ fontSize:11, color:'#4ade80' }}>✓ Done</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REPORT */}
          {tab === 'report' && (
            <div className="anim-up">
              <h2 style={{ fontSize:24, fontWeight:700, color:'white', marginBottom:8, letterSpacing:'-0.4px' }}>📊 Daily Report</h2>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginBottom:24 }}>Everything that happened in the quest realm today.</p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:20 }}>
                {[['✅','3','Quests completed'],['⭐',String(totalXpToday),'XP earned'],['🤖','2','AI handled']].map(([e,v,l])=>(
                  <div key={l} style={{ ...glass, padding:'18px 16px', textAlign:'center' }}>
                    <div style={{ fontSize:28, marginBottom:8 }}>{e}</div>
                    <div style={{ fontSize:28, fontWeight:700, color:'white', marginBottom:2 }}>{v}</div>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ ...glass, marginBottom:16 }}>
                <div style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', letterSpacing:'0.08em', marginBottom:16 }}>COMPLETED QUESTS</div>
                {HISTORY[0].entries.map((e,i)=>(
                  <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom:i<HISTORY[0].entries.length-1?'1px solid rgba(255,255,255,0.06)':'none' }}>
                    <span style={{ fontSize:20 }}>{e.emoji}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, fontWeight:500, color:'white' }}>{e.kid} completed "{e.quest}"</div>
                      <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>{e.time}</div>
                    </div>
                    <div style={{ fontSize:13, fontWeight:700, color:'#fbbf24' }}>+{e.xp} XP</div>
                  </div>
                ))}
              </div>
              <div style={{ ...glass, background:'rgba(124,58,237,0.12)', borderColor:'rgba(167,139,250,0.2)' }}>
                <div style={{ fontSize:14, fontWeight:600, color:'#a78bfa', marginBottom:14 }}>🤖 AI Negotiation Log</div>
                {[
                  { kid:'Emma', arg:'"This is boring!"', reply:'Even heroes do boring things! Mom\'s rule: No screen time until quests are done. Finish fast and get to the fun stuff.' },
                  { kid:'Jake', arg:'"Why do I have to?"', reply:'Great question! Mom said: Everyone helps, everyone benefits. When everyone helps, the whole family wins — including you.' },
                ].map((n,i)=>(
                  <div key={i} style={{ marginBottom:i===0?14:0, padding:14, background:'rgba(255,255,255,0.06)', borderRadius:12, border:'1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                      <KidAvatar name={n.kid} size={26} />
                      <span style={{ fontSize:13, fontWeight:600, color:'white' }}>{n.kid}: <em style={{ color:'rgba(255,255,255,0.5)', fontWeight:400 }}>{n.arg}</em></span>
                    </div>
                    <div style={{ fontSize:13, color:'rgba(255,255,255,0.6)', lineHeight:1.6, paddingLeft:34 }}>🤖 {n.reply}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  )
}
