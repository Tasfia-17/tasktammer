'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import questsData from '@/data/quests.json'

type Step = 'welcome' | 'family' | 'rules' | 'rewards'

const CHORES = ['vacuum','dishes','laundry','trash','bedroom','bathroom','garden','cooking','pet','homework','groceries','windows']

// Duolingo-style character illustrations
function HeroCharacter() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:180, height:180 }}>
      {/* Body */}
      <ellipse cx="100" cy="140" rx="45" ry="35" fill="#58cc02"/>
      {/* Arms */}
      <ellipse cx="55" cy="130" rx="14" ry="10" fill="#58cc02" transform="rotate(-20 55 130)"/>
      <ellipse cx="145" cy="130" rx="14" ry="10" fill="#58cc02" transform="rotate(20 145 130)"/>
      {/* Head */}
      <circle cx="100" cy="88" r="42" fill="#fde68a"/>
      {/* Eyes */}
      <circle cx="86" cy="84" r="8" fill="white"/>
      <circle cx="114" cy="84" r="8" fill="white"/>
      <circle cx="88" cy="85" r="4" fill="#1a1a1a"/>
      <circle cx="116" cy="85" r="4" fill="#1a1a1a"/>
      <circle cx="89" cy="83" r="1.5" fill="white"/>
      <circle cx="117" cy="83" r="1.5" fill="white"/>
      {/* Big smile */}
      <path d="M82 98 Q100 114 118 98" stroke="#92400e" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M82 98 Q100 118 118 98" fill="#f87171" opacity="0.3"/>
      {/* Rosy cheeks */}
      <circle cx="76" cy="96" r="7" fill="rgba(236,72,153,0.25)"/>
      <circle cx="124" cy="96" r="7" fill="rgba(236,72,153,0.25)"/>
      {/* Crown */}
      <path d="M72 60 L76 44 L86 54 L100 38 L114 54 L124 44 L128 60 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5"/>
      <circle cx="100" cy="40" r="4" fill="#ec4899"/>
      <circle cx="76" cy="46" r="3" fill="#7c3aed"/>
      <circle cx="124" cy="46" r="3" fill="#7c3aed"/>
      {/* Sword */}
      <rect x="138" y="100" width="6" height="40" rx="3" fill="#94a3b8" transform="rotate(30 138 100)"/>
      <rect x="130" y="96" width="20" height="5" rx="2.5" fill="#fbbf24" transform="rotate(30 130 96)"/>
      {/* Stars */}
      <text x="20" y="70" fontSize="18" opacity="0.8">⭐</text>
      <text x="158" y="60" fontSize="14" opacity="0.7">✨</text>
      <text x="30" y="155" fontSize="12" opacity="0.6">🌟</text>
    </svg>
  )
}

function FamilyCharacter() {
  return (
    <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:220, height:165 }}>
      {/* Mom */}
      <circle cx="80" cy="70" r="32" fill="#fde68a"/>
      <path d="M48 68 Q50 44 80 42 Q110 44 112 68" fill="#92400e"/>
      <path d="M48 68 Q44 80 48 90 Q52 84 52 76" fill="#92400e"/>
      <path d="M112 68 Q116 80 112 90 Q108 84 108 76" fill="#92400e"/>
      <circle cx="70" cy="68" r="5" fill="white"/><circle cx="71" cy="68" r="2.5" fill="#1a1a1a"/>
      <circle cx="90" cy="68" r="5" fill="white"/><circle cx="91" cy="68" r="2.5" fill="#1a1a1a"/>
      <path d="M70 80 Q80 88 90 80" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <circle cx="65" cy="78" r="4" fill="rgba(236,72,153,0.3)"/>
      <circle cx="95" cy="78" r="4" fill="rgba(236,72,153,0.3)"/>
      <path d="M60 56 L62 48 L68 54 L80 44 L92 54 L98 48 L100 56 Z" fill="#fbbf24"/>
      <ellipse cx="80" cy="118" rx="32" ry="22" fill="#ec4899"/>
      {/* Kid 1 */}
      <circle cx="155" cy="80" r="26" fill="#fde68a"/>
      <ellipse cx="155" cy="56" rx="20" ry="14" fill="#7c3aed"/>
      <circle cx="146" cy="78" r="4" fill="white"/><circle cx="147" cy="78" r="2" fill="#1a1a1a"/>
      <circle cx="164" cy="78" r="4" fill="white"/><circle cx="165" cy="78" r="2" fill="#1a1a1a"/>
      <path d="M147 88 Q155 94 163 88" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <ellipse cx="155" cy="122" rx="24" ry="18" fill="#7c3aed"/>
      {/* Kid 2 */}
      <circle cx="200" cy="90" r="20" fill="#fde68a"/>
      <ellipse cx="200" cy="72" rx="16" ry="10" fill="#f97316"/>
      <circle cx="193" cy="88" r="3" fill="white"/><circle cx="194" cy="88" r="1.5" fill="#1a1a1a"/>
      <circle cx="207" cy="88" r="3" fill="white"/><circle cx="208" cy="88" r="1.5" fill="#1a1a1a"/>
      <path d="M194 96 Q200 101 206 96" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <ellipse cx="200" cy="128" rx="18" ry="14" fill="#f97316"/>
      {/* XP bubbles */}
      <text x="10" y="40" fontSize="14">⚔️</text>
      <text x="170" y="30" fontSize="12">⭐</text>
      <text x="10" y="160" fontSize="12">🏆</text>
    </svg>
  )
}

function RewardCharacter() {
  return (
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:160, height:160 }}>
      {/* Trophy */}
      <rect x="70" y="120" width="40" height="12" rx="4" fill="#fbbf24"/>
      <rect x="78" y="108" width="24" height="14" rx="2" fill="#fbbf24"/>
      <path d="M50 40 Q50 100 90 100 Q130 100 130 40 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
      <path d="M50 55 Q35 55 35 75 Q35 90 50 90" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <path d="M130 55 Q145 55 145 75 Q145 90 130 90" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <text x="72" y="82" fontSize="28">🏆</text>
      {/* Stars around */}
      <text x="20" y="50" fontSize="20" style={{ animation:'wiggle 0.5s ease-in-out infinite' }}>⭐</text>
      <text x="140" y="50" fontSize="16">✨</text>
      <text x="30" y="130" fontSize="14">🌟</text>
      <text x="140" y="130" fontSize="18">⭐</text>
      {/* Confetti dots */}
      <circle cx="60" cy="30" r="5" fill="#ec4899"/>
      <circle cx="120" cy="25" r="4" fill="#7c3aed"/>
      <circle cx="155" cy="70" r="5" fill="#58cc02"/>
      <circle cx="25" cy="100" r="4" fill="#06b6d4"/>
    </svg>
  )
}

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>('welcome')
  const [momName, setMomName] = useState('')
  const [kids, setKids] = useState([{ name:'', age:'' }])
  const [rules, setRules] = useState(['Everyone helps, everyone benefits.','No screen time until quests are done.','Arguing makes the quest harder, not easier.'])
  const [selectedRewards, setSelectedRewards] = useState<string[]>(['screen_30','screen_60','dessert','bedtime'])
  const [selectedChores, setSelectedChores] = useState<string[]>(['vacuum','dishes','laundry','trash','bedroom'])
  const router = useRouter()

  const addKid = () => setKids(p => [...p, { name:'', age:'' }])
  const updateKid = (i:number, f:'name'|'age', v:string) => setKids(p => p.map((k,idx) => idx===i?{...k,[f]:v}:k))
  const toggleReward = (id:string) => setSelectedRewards(p => p.includes(id)?p.filter(x=>x!==id):[...p,id])
  const toggleChore  = (c:string)  => setSelectedChores(p  => p.includes(c) ?p.filter(x=>x!==c) :[...p,c])

  const save = () => {
    localStorage.setItem('tt_family', JSON.stringify({ momName, kids:kids.filter(k=>k.name), rules, rewards:selectedRewards, chores:selectedChores }))
    router.push('/mom')
  }

  const STEPS: Step[] = ['welcome','family','rules','rewards']
  const stepIdx = STEPS.indexOf(step)
  const progress = ((stepIdx) / (STEPS.length - 1)) * 100

  const inp: React.CSSProperties = { width:'100%', padding:'12px 16px', borderRadius:12, border:'2px solid var(--cloud)', background:'white', color:'var(--almost-black)', fontSize:15, fontFamily:"'Nunito',sans-serif", fontWeight:600, outline:'none', transition:'border-color 0.2s' }

  return (
    <div style={{ minHeight:'100vh', background:'white', fontFamily:"'Nunito',sans-serif" }}>
      {/* Top bar — Duolingo style */}
      <div style={{ padding:'16px 24px', display:'flex', alignItems:'center', gap:16, borderBottom:'2px solid var(--cloud)' }}>
        <Link href="/" style={{ fontSize:22, textDecoration:'none' }}>✕</Link>
        {/* Progress bar */}
        <div style={{ flex:1, height:16, background:'var(--cloud)', borderRadius:999, overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${progress}%`, background:'var(--duo-green)', borderRadius:999, transition:'width 0.4s cubic-bezier(0.19,1,0.22,1)', boxShadow:'0 2px 0 var(--duo-shadow)' }} />
        </div>
        <div style={{ fontSize:14, fontWeight:700, color:'var(--graphite)', minWidth:40, textAlign:'right' }}>{Math.round(progress)}%</div>
      </div>

      <div style={{ maxWidth:480, margin:'0 auto', padding:'32px 24px' }}>

        {/* WELCOME */}
        {step === 'welcome' && (
          <div className="anim-up" style={{ textAlign:'center' }}>
            <div style={{ display:'flex', justifyContent:'center', marginBottom:8 }} className="bounce">
              <HeroCharacter />
            </div>
            <h1 style={{ fontSize:32, fontWeight:900, color:'var(--almost-black)', letterSpacing:'-0.5px', marginBottom:12, lineHeight:1.2 }}>
              Turn chores into<br /><span style={{ color:'var(--duo-green)' }}>epic quests!</span>
            </h1>
            <p style={{ fontSize:16, color:'var(--graphite)', lineHeight:1.6, marginBottom:32, fontFamily:"'Inter',sans-serif", fontWeight:400 }}>
              Kids earn XP and unlock real rewards. Mom stops nagging. The AI handles every argument.
            </p>
            <button onClick={() => setStep('family')} className="duo-btn" style={{ width:'100%', fontSize:17, padding:'16px 0' }}>
              GET STARTED
            </button>
            <div style={{ marginTop:16 }}>
              <Link href="/mom" className="duo-btn-outline" style={{ width:'100%', display:'flex', justifyContent:'center', padding:'14px 0', fontSize:15 }}>
                I ALREADY HAVE AN ACCOUNT
              </Link>
            </div>
          </div>
        )}

        {/* FAMILY */}
        {step === 'family' && (
          <div className="anim-up">
            <div style={{ display:'flex', justifyContent:'center', marginBottom:4 }}>
              <FamilyCharacter />
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:'var(--almost-black)', marginBottom:6, textAlign:'center' }}>Meet your quest party!</h2>
            <p style={{ fontSize:15, color:'var(--graphite)', marginBottom:24, textAlign:'center', fontFamily:"'Inter',sans-serif" }}>Tell us who's in the family.</p>

            <div style={{ marginBottom:16 }}>
              <label style={{ fontSize:13, fontWeight:800, color:'var(--charcoal)', letterSpacing:'0.05em', display:'block', marginBottom:8 }}>YOUR NAME</label>
              <input value={momName} onChange={e => setMomName(e.target.value)} placeholder="e.g. Sarah" style={inp}
                onFocus={e => e.target.style.borderColor='var(--duo-green)'}
                onBlur={e => e.target.style.borderColor='var(--cloud)'} />
            </div>

            <div style={{ marginBottom:16 }}>
              <label style={{ fontSize:13, fontWeight:800, color:'var(--charcoal)', letterSpacing:'0.05em', display:'block', marginBottom:8 }}>YOUR KIDS</label>
              {kids.map((k,i) => (
                <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 80px', gap:8, marginBottom:8 }}>
                  <input value={k.name} onChange={e => updateKid(i,'name',e.target.value)} placeholder={`Kid ${i+1} name`} style={inp}
                    onFocus={e => e.target.style.borderColor='var(--duo-green)'}
                    onBlur={e => e.target.style.borderColor='var(--cloud)'} />
                  <input value={k.age} onChange={e => updateKid(i,'age',e.target.value)} placeholder="Age" style={inp}
                    onFocus={e => e.target.style.borderColor='var(--duo-green)'}
                    onBlur={e => e.target.style.borderColor='var(--cloud)'} />
                </div>
              ))}
              <button onClick={addKid} style={{ fontSize:14, fontWeight:700, color:'var(--sky)', background:'none', border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", marginTop:4 }}>+ ADD ANOTHER KID</button>
            </div>

            <div style={{ marginBottom:24 }}>
              <label style={{ fontSize:13, fontWeight:800, color:'var(--charcoal)', letterSpacing:'0.05em', display:'block', marginBottom:8 }}>CHORE TYPES</label>
              <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                {CHORES.map(c => {
                  const on = selectedChores.includes(c)
                  return <button key={c} onClick={() => toggleChore(c)} style={{ padding:'7px 14px', borderRadius:999, fontSize:13, fontWeight:700, border:`2px solid ${on?'var(--duo-green)':'var(--cloud)'}`, background:on?'#d7ffb8':'white', color:on?'#2d6a00':'var(--graphite)', cursor:'pointer', fontFamily:"'Nunito',sans-serif", transition:'all 0.15s', boxShadow:on?'0 2px 0 var(--duo-shadow)':'none' }}>{c}</button>
                })}
              </div>
            </div>

            <button onClick={() => setStep('rules')} disabled={!momName || kids.every(k=>!k.name)} className="duo-btn" style={{ width:'100%', fontSize:17, padding:'16px 0', opacity:(!momName||kids.every(k=>!k.name))?0.4:1 }}>
              CONTINUE
            </button>
          </div>
        )}

        {/* RULES */}
        {step === 'rules' && (
          <div className="anim-up">
            <div style={{ textAlign:'center', marginBottom:8 }}>
              <div style={{ fontSize:72, marginBottom:8 }} className="wiggle">🤖</div>
              <h2 style={{ fontSize:26, fontWeight:900, color:'var(--almost-black)', marginBottom:6 }}>Set the AI's rules</h2>
              <p style={{ fontSize:15, color:'var(--graphite)', marginBottom:24, fontFamily:"'Inter',sans-serif" }}>When kids argue, the AI uses these to respond calmly — so you don't have to.</p>
            </div>
            {rules.map((r,i) => (
              <div key={i} style={{ marginBottom:10 }}>
                <input value={r} onChange={e => setRules(p => p.map((x,idx) => idx===i?e.target.value:x))} style={inp}
                  onFocus={e => e.target.style.borderColor='var(--sky)'}
                  onBlur={e => e.target.style.borderColor='var(--cloud)'} />
              </div>
            ))}
            <button onClick={() => setRules(p => [...p,''])} style={{ fontSize:14, fontWeight:700, color:'var(--sky)', background:'none', border:'none', cursor:'pointer', fontFamily:"'Nunito',sans-serif", marginBottom:24, display:'block' }}>+ ADD A RULE</button>
            <button onClick={() => setStep('rewards')} className="duo-btn" style={{ width:'100%', fontSize:17, padding:'16px 0' }}>CONTINUE</button>
            <button onClick={() => setStep('family')} style={{ width:'100%', marginTop:12, padding:'14px 0', borderRadius:12, border:'2px solid var(--cloud)', background:'white', color:'var(--graphite)', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>BACK</button>
          </div>
        )}

        {/* REWARDS */}
        {step === 'rewards' && (
          <div className="anim-up">
            <div style={{ textAlign:'center', marginBottom:8 }}>
              <div style={{ display:'flex', justifyContent:'center', marginBottom:4 }} className="bounce">
                <RewardCharacter />
              </div>
              <h2 style={{ fontSize:26, fontWeight:900, color:'var(--almost-black)', marginBottom:6 }}>Choose the rewards!</h2>
              <p style={{ fontSize:15, color:'var(--graphite)', marginBottom:24, fontFamily:"'Inter',sans-serif" }}>Kids earn XP and spend it on these. Pick what you allow.</p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:24 }}>
              {questsData.rewards.map(r => {
                const on = selectedRewards.includes(r.id)
                return (
                  <button key={r.id} onClick={() => toggleReward(r.id)}
                    style={{ padding:'16px 12px', borderRadius:16, border:`2px solid ${on?'var(--duo-green)':'var(--cloud)'}`, background:on?'#d7ffb8':'white', cursor:'pointer', textAlign:'center', fontFamily:"'Nunito',sans-serif", transition:'all 0.15s', boxShadow:on?'0 3px 0 var(--duo-shadow)':'0 3px 0 var(--cloud)' }}>
                    <div style={{ fontSize:28, marginBottom:6 }}>{r.emoji}</div>
                    <div style={{ fontSize:13, fontWeight:800, color:on?'#2d6a00':'var(--charcoal)', marginBottom:4 }}>{r.label}</div>
                    <div style={{ fontSize:13, fontWeight:900, color:'#d97706' }}>{r.cost} XP</div>
                  </button>
                )
              })}
            </div>
            <button onClick={save} className="duo-btn" style={{ width:'100%', fontSize:17, padding:'16px 0', background:'#58cc02' }}>
              🚀 START QUESTING!
            </button>
            <button onClick={() => setStep('rules')} style={{ width:'100%', marginTop:12, padding:'14px 0', borderRadius:12, border:'2px solid var(--cloud)', background:'white', color:'var(--graphite)', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>BACK</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes wiggle { 0%,100%{transform:rotate(-5deg)} 50%{transform:rotate(5deg)} }
      `}</style>
    </div>
  )
}
