'use client'
import Link from 'next/link'
import { KidAvatar, MomAvatar } from '@/components/Avatars'

// Big hero illustration — mom + kids quest scene
function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:'100%', maxWidth:420 }}>
      {/* Background blobs */}
      <ellipse cx="200" cy="280" rx="180" ry="40" fill="#d7ffb8" opacity="0.6"/>
      <circle cx="320" cy="80" r="60" fill="#d7ffb8" opacity="0.4"/>
      <circle cx="80"  cy="100" r="45" fill="#bfdbfe" opacity="0.4"/>

      {/* Mom — center */}
      <ellipse cx="200" cy="240" rx="38" ry="28" fill="#ec4899"/>
      <circle  cx="200" cy="170" r="38" fill="#fde68a"/>
      {/* Mom hair */}
      <ellipse cx="200" cy="148" rx="30" ry="18" fill="#92400e"/>
      <path d="M170 155 Q166 170 170 182 Q174 174 174 164" fill="#92400e"/>
      <path d="M230 155 Q234 170 230 182 Q226 174 226 164" fill="#92400e"/>
      {/* Mom eyes */}
      <circle cx="190" cy="168" r="5" fill="white"/><circle cx="191" cy="168" r="2.5" fill="#1a1a1a"/>
      <circle cx="210" cy="168" r="5" fill="white"/><circle cx="211" cy="168" r="2.5" fill="#1a1a1a"/>
      {/* Mom lashes */}
      <line x1="188" y1="163" x2="187" y2="161" stroke="#92400e" strokeWidth="1.2"/>
      <line x1="190" y1="163" x2="190" y2="161" stroke="#92400e" strokeWidth="1.2"/>
      <line x1="208" y1="163" x2="208" y2="161" stroke="#92400e" strokeWidth="1.2"/>
      <line x1="210" y1="163" x2="211" y2="161" stroke="#92400e" strokeWidth="1.2"/>
      {/* Mom smile */}
      <path d="M190 178 Q200 186 210 178" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Mom cheeks */}
      <circle cx="183" cy="176" r="5" fill="rgba(236,72,153,0.25)"/>
      <circle cx="217" cy="176" r="5" fill="rgba(236,72,153,0.25)"/>
      {/* Mom crown */}
      <path d="M178 148 L181 138 L188 145 L200 132 L212 145 L219 138 L222 148 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5"/>
      <circle cx="200" cy="134" r="3.5" fill="#ec4899"/>

      {/* Kid left — wizard */}
      <ellipse cx="110" cy="248" rx="28" ry="22" fill="#7c3aed"/>
      <circle  cx="110" cy="192" r="30" fill="#fde68a"/>
      <path d="M110 162 L122 184 H98 Z" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1.5"/>
      <rect x="94" y="182" width="32" height="4" rx="2" fill="#7c3aed"/>
      <circle cx="110" cy="165" r="3" fill="#fbbf24"/>
      <circle cx="102" cy="190" r="4" fill="white"/><circle cx="103" cy="190" r="2" fill="#1a1a1a"/>
      <circle cx="118" cy="190" r="4" fill="white"/><circle cx="119" cy="190" r="2" fill="#1a1a1a"/>
      <path d="M103 200 Q110 206 117 200" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      {/* Wizard wand */}
      <line x1="82" y1="220" x2="96" y2="208" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="80" cy="222" r="5" fill="#fbbf24"/>
      <text x="60" y="175" fontSize="14">✨</text>

      {/* Kid right — knight */}
      <ellipse cx="290" cy="248" rx="28" ry="22" fill="#64748b"/>
      <circle  cx="290" cy="192" r="30" fill="#94a3b8"/>
      <path d="M268 196 Q268 174 290 172 Q312 174 312 196 L312 202 Q312 208 290 210 Q268 208 268 202 Z" fill="#64748b"/>
      <rect x="274" y="192" width="32" height="10" rx="2" fill="#94a3b8"/>
      <rect x="276" y="195" width="28" height="4" rx="1" fill="#1e293b"/>
      <path d="M290 172 Q286 162 282 164 Q286 168 290 172" fill="#ef4444"/>
      <path d="M290 172 Q294 162 298 164 Q294 168 290 172" fill="#fbbf24"/>
      {/* Sword */}
      <rect x="308" y="210" width="5" height="32" rx="2.5" fill="#94a3b8" transform="rotate(25 308 210)"/>
      <rect x="302" y="207" width="16" height="4" rx="2" fill="#fbbf24" transform="rotate(25 302 207)"/>
      <text x="318" y="175" fontSize="14">⚔️</text>

      {/* XP bubbles floating */}
      <g transform="translate(50,60)">
        <rect width="64" height="28" rx="14" fill="#58cc02"/>
        <text x="10" y="19" fontSize="13" fontWeight="700" fill="white">+50 XP</text>
      </g>
      <g transform="translate(290,50)">
        <rect width="64" height="28" rx="14" fill="#fbbf24"/>
        <text x="10" y="19" fontSize="13" fontWeight="700" fill="white">+40 XP</text>
      </g>
      <g transform="translate(155,40)">
        <rect width="72" height="28" rx="14" fill="#a78bfa"/>
        <text x="8" y="19" fontSize="13" fontWeight="700" fill="white">LEVEL UP!</text>
      </g>

      {/* Stars */}
      <text x="30"  y="240" fontSize="18" opacity="0.7">⭐</text>
      <text x="355" y="230" fontSize="16" opacity="0.7">🌟</text>
      <text x="170" y="310" fontSize="14" opacity="0.6">✨</text>
    </svg>
  )
}

// Feature illustration — quest card
function QuestIllustration() {
  return (
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:'100%', maxWidth:340 }}>
      <rect width="320" height="240" rx="20" fill="white" stroke="#e5e5e5" strokeWidth="2"/>
      {/* Header */}
      <rect x="0" y="0" width="320" height="56" rx="20" fill="#58cc02"/>
      <rect x="0" y="36" width="320" height="20" fill="#58cc02"/>
      <text x="20" y="36" fontSize="18" fontWeight="800" fill="white">⚔️ Today's Quests</text>
      {/* Quest rows */}
      {[
        { y:72,  emoji:'🌪️', title:'Defeat the Dust Bunnies', xp:50, color:'#d7ffb8', done:true  },
        { y:120, emoji:'🐉', title:'The Great Dish Dragon',   xp:40, color:'#bfdbfe', done:false },
        { y:168, emoji:'📚', title:'The Knowledge Dungeon',   xp:90, color:'#e9d5ff', done:false },
      ].map(q => (
        <g key={q.y}>
          <rect x="12" y={q.y} width="296" height="40" rx="12" fill={q.done?'#f0fdf4':'#f8fafc'} stroke={q.done?'#86efac':'#e2e8f0'} strokeWidth="1.5"/>
          <rect x="20" y={q.y+8} width="24" height="24" rx="8" fill={q.color}/>
          <text x="24" y={q.y+24} fontSize="14">{q.emoji}</text>
          <text x="52" y={q.y+24} fontSize="12" fontWeight="700" fill="#1a1a1a">{q.title}</text>
          <rect x="248" y={q.y+10} width="48" height="20" rx="10" fill={q.done?'#58cc02':'#fbbf24'}/>
          <text x="256" y={q.y+24} fontSize="11" fontWeight="800" fill="white">+{q.xp} XP</text>
          {q.done && <text x="300" y={q.y+24} fontSize="14">✅</text>}
        </g>
      ))}
    </svg>
  )
}

// Feature illustration — reward shop
function RewardIllustration() {
  return (
    <svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:'100%', maxWidth:340 }}>
      <rect width="320" height="240" rx="20" fill="white" stroke="#e5e5e5" strokeWidth="2"/>
      <rect x="0" y="0" width="320" height="56" rx="20" fill="#1cb0f6"/>
      <rect x="0" y="36" width="320" height="20" fill="#1cb0f6"/>
      <text x="20" y="36" fontSize="18" fontWeight="800" fill="white">🏪 Reward Shop</text>
      <text x="20" y="72" fontSize="13" fill="#777">You have</text>
      <text x="72" y="72" fontSize="14" fontWeight="800" fill="#fbbf24">240 XP</text>
      {[
        { x:12,  y:84,  emoji:'📱', label:'30 min screen', cost:50,  can:true  },
        { x:164, y:84,  emoji:'🎮', label:'1hr screen',    cost:90,  can:true  },
        { x:12,  y:156, emoji:'🍦', label:'Dessert pick',  cost:60,  can:true  },
        { x:164, y:156, emoji:'🌙', label:'Late bedtime',  cost:80,  can:true  },
      ].map(r => (
        <g key={r.x+r.y}>
          <rect x={r.x} y={r.y} width="140" height="64" rx="14" fill={r.can?'#f0fdf4':'#f8fafc'} stroke={r.can?'#86efac':'#e2e8f0'} strokeWidth="2"/>
          <text x={r.x+12} y={r.y+28} fontSize="22">{r.emoji}</text>
          <text x={r.x+44} y={r.y+24} fontSize="12" fontWeight="700" fill="#1a1a1a">{r.label}</text>
          <rect x={r.x+44} y={r.y+34} width="60" height="18" rx="9" fill="#fbbf24"/>
          <text x={r.x+52} y={r.y+46} fontSize="11" fontWeight="800" fill="white">{r.cost} XP</text>
        </g>
      ))}
    </svg>
  )
}

const FEATURES = [
  {
    emoji:'⚔️',
    title:'Chores become epic quests',
    desc:'"Vacuum the living room" becomes "Defeat the Dust Bunnies." Kids actually want to do it.',
    color:'#58cc02',
    bg:'#d7ffb8',
    illustration: <QuestIllustration />,
    flip: false,
  },
  {
    emoji:'🏪',
    title:'Real rewards, earned with XP',
    desc:'Kids earn XP for every quest and spend it on real rewards — screen time, dessert, late bedtime. You choose what\'s on the menu.',
    color:'#1cb0f6',
    bg:'#bfdbfe',
    illustration: <RewardIllustration />,
    flip: true,
  },
]

export default function Home() {
  return (
    <div style={{ background:'white', fontFamily:"'Nunito',sans-serif", color:'var(--almost-black)' }}>

      {/* Nav */}
      <nav style={{ padding:'0 40px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:'2px solid var(--cloud)', position:'sticky', top:0, background:'white', zIndex:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:26 }}>⚔️</span>
          <span style={{ fontSize:20, fontWeight:900, color:'var(--almost-black)', letterSpacing:'-0.3px' }}>TaskTammer</span>
        </div>
        <div style={{ display:'flex', gap:10, alignItems:'center' }}>
          <Link href="/mom" style={{ fontSize:15, fontWeight:700, color:'var(--sky)', textDecoration:'none', padding:'8px 16px' }}>Mom's HQ</Link>
          <Link href="/onboarding" className="duo-btn" style={{ padding:'10px 24px', fontSize:15 }}>GET STARTED</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth:1100, margin:'0 auto', padding:'60px 40px 40px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center' }}>
        <div className="anim-up">
          <h1 style={{ fontSize:'clamp(40px,5vw,60px)', fontWeight:900, lineHeight:1.1, letterSpacing:'-1px', marginBottom:20 }}>
            Chores are <span style={{ color:'var(--duo-green)' }}>boring.</span><br />
            Quests are <span style={{ color:'var(--sky)' }}>legendary.</span>
          </h1>
          <p style={{ fontSize:18, color:'var(--graphite)', lineHeight:1.7, marginBottom:32, fontFamily:"'Inter',sans-serif", fontWeight:400, maxWidth:440 }}>
            AI turns every chore into an epic quest. Kids earn XP and unlock real rewards. Mom stops nagging — the AI handles every argument.
          </p>
          <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:32 }}>
            <Link href="/onboarding" className="duo-btn" style={{ fontSize:17, padding:'16px 36px' }}>GET STARTED</Link>
            <Link href="/mom" className="duo-btn-outline" style={{ fontSize:17, padding:'14px 28px' }}>MOM'S HQ</Link>
          </div>
          {/* Kid avatars */}
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ display:'flex' }}>
              {['Emma','Jake','Mia','Leo'].map((n,i) => (
                <div key={n} style={{ marginLeft:i>0?-8:0, border:'2px solid white', borderRadius:'50%' }}>
                  <KidAvatar name={n} size={36} />
                </div>
              ))}
            </div>
            <span style={{ fontSize:14, color:'var(--graphite)', fontFamily:"'Inter',sans-serif" }}>
              Kids love questing more than chores
            </span>
          </div>
        </div>
        <div className="anim-up-2" style={{ display:'flex', justifyContent:'center' }}>
          <HeroIllustration />
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background:'#f0fdf4', borderTop:'2px solid #d7ffb8', borderBottom:'2px solid #d7ffb8', padding:'32px 40px' }}>
        <div style={{ maxWidth:900, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24, textAlign:'center' }}>
          {[
            { emoji:'😤', value:'3×/day', label:'Mom used to nag' },
            { emoji:'🤖', value:'0',      label:'Times mom negotiates' },
            { emoji:'⚔️', value:'12',     label:'Quest types' },
            { emoji:'🏆', value:'∞',      label:'XP kids can earn' },
          ].map(s => (
            <div key={s.value}>
              <div style={{ fontSize:28, marginBottom:6 }}>{s.emoji}</div>
              <div style={{ fontSize:32, fontWeight:900, color:'var(--duo-green)', marginBottom:4 }}>{s.value}</div>
              <div style={{ fontSize:14, color:'var(--graphite)', fontFamily:"'Inter',sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature sections — Duolingo alternating */}
      {FEATURES.map((f, i) => (
        <section key={f.title} style={{ maxWidth:1100, margin:'0 auto', padding:'80px 40px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center', direction: f.flip ? 'rtl' : 'ltr' }}>
          <div style={{ direction:'ltr' }} className="anim-up">
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 16px', borderRadius:999, background:f.bg, marginBottom:20 }}>
              <span style={{ fontSize:18 }}>{f.emoji}</span>
              <span style={{ fontSize:13, fontWeight:800, color:f.color }}>FOR KIDS</span>
            </div>
            <h2 style={{ fontSize:36, fontWeight:900, lineHeight:1.2, letterSpacing:'-0.5px', marginBottom:16 }}>{f.title}</h2>
            <p style={{ fontSize:17, color:'var(--graphite)', lineHeight:1.7, marginBottom:28, fontFamily:"'Inter',sans-serif", fontWeight:400 }}>{f.desc}</p>
            <Link href="/onboarding" className="duo-btn" style={{ fontSize:15, padding:'13px 28px', background:f.color, boxShadow:`0 4px 0 ${f.color === '#58cc02' ? '#3f8f01' : '#0a8fc4'}` }}>TRY IT FREE</Link>
          </div>
          <div style={{ direction:'ltr', display:'flex', justifyContent:'center' }} className="anim-up-2">
            {f.illustration}
          </div>
        </section>
      ))}

      {/* AI negotiator section */}
      <section style={{ background:'#faf5ff', borderTop:'2px solid #e9d5ff', borderBottom:'2px solid #e9d5ff', padding:'80px 40px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }}>
          <div className="anim-up">
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 16px', borderRadius:999, background:'#e9d5ff', marginBottom:20 }}>
              <span style={{ fontSize:18 }}>🤖</span>
              <span style={{ fontSize:13, fontWeight:800, color:'#7c3aed' }}>AI NEGOTIATOR</span>
            </div>
            <h2 style={{ fontSize:36, fontWeight:900, lineHeight:1.2, letterSpacing:'-0.5px', marginBottom:16 }}>
              Kids argue with the AI.<br />Not with you.
            </h2>
            <p style={{ fontSize:17, color:'var(--graphite)', lineHeight:1.7, marginBottom:28, fontFamily:"'Inter',sans-serif", fontWeight:400 }}>
              When a kid says "this is unfair!", the AI responds calmly using your pre-set rules. Mom never has to step in. The AI is always patient, always consistent.
            </p>
            <Link href="/onboarding" className="duo-btn" style={{ fontSize:15, padding:'13px 28px', background:'#7c3aed', boxShadow:'0 4px 0 #5b21b6' }}>SET UP YOUR RULES</Link>
          </div>
          {/* Chat illustration */}
          <div className="anim-up-2">
            <div style={{ background:'white', borderRadius:20, border:'2px solid #e9d5ff', padding:24, maxWidth:340 }}>
              <div style={{ fontSize:13, fontWeight:700, color:'#7c3aed', marginBottom:16 }}>🤖 AI Negotiator</div>
              {[
                { from:'kid',  text:'"This is SO unfair! Why do I have to vacuum?!"', avatar:'Emma' },
                { from:'ai',   text:'Even heroes do boring things! Mom\'s rule: no screen time until quests are done. Finish fast and get to the fun stuff. ⚔️' },
                { from:'kid',  text:'"...fine. 😤"', avatar:'Emma' },
              ].map((m,i) => (
                <div key={i} style={{ display:'flex', gap:8, marginBottom:12, flexDirection:m.from==='ai'?'row-reverse':'row' }}>
                  {m.from==='kid' && <KidAvatar name={m.avatar!} size={28} />}
                  {m.from==='ai' && <div style={{ width:28, height:28, borderRadius:'50%', background:'linear-gradient(135deg,#7c3aed,#ec4899)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0 }}>🤖</div>}
                  <div style={{ padding:'10px 14px', borderRadius:14, background:m.from==='ai'?'#f3e8ff':'#f0fdf4', border:`1px solid ${m.from==='ai'?'#e9d5ff':'#d7ffb8'}`, fontSize:13, color:'var(--almost-black)', lineHeight:1.5, maxWidth:220, fontFamily:"'Inter',sans-serif" }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:'80px 40px', textAlign:'center', background:'white' }}>
        <div style={{ display:'flex', justifyContent:'center', gap:-16, marginBottom:24 }}>
          <MomAvatar size={80} />
        </div>
        <h2 style={{ fontSize:40, fontWeight:900, letterSpacing:'-0.8px', marginBottom:16 }}>
          Ready to <span style={{ color:'var(--duo-green)' }}>tame the chaos?</span>
        </h2>
        <p style={{ fontSize:18, color:'var(--graphite)', marginBottom:36, fontFamily:"'Inter',sans-serif" }}>Set up your family in 2 minutes. Free forever.</p>
        <Link href="/onboarding" className="duo-btn" style={{ fontSize:18, padding:'18px 52px' }}>GET STARTED — IT'S FREE</Link>
      </section>

      {/* Footer */}
      <footer style={{ background:'var(--almost-black)', padding:'32px 40px', textAlign:'center' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, marginBottom:12 }}>
          <span style={{ fontSize:20 }}>⚔️</span>
          <span style={{ fontSize:16, fontWeight:900, color:'white' }}>TaskTammer</span>
        </div>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.4)', fontFamily:"'Inter',sans-serif" }}>Built for the Nori Mother's Day Challenge 2026</p>
      </footer>
    </div>
  )
}
