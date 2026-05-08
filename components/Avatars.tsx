// Cartoon avatar SVGs — each kid gets one based on their name hash
const AVATARS = [
  // Wizard kid
  (color: string) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill={color}/>
      {/* Hat */}
      <path d="M40 8 L52 32 H28 Z" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1.5"/>
      <rect x="24" y="30" width="32" height="5" rx="2.5" fill="#7c3aed"/>
      <circle cx="40" cy="12" r="3" fill="#fbbf24"/>
      {/* Face */}
      <circle cx="40" cy="48" r="16" fill="#fde68a"/>
      {/* Eyes */}
      <circle cx="34" cy="46" r="3" fill="white"/><circle cx="35" cy="46" r="1.5" fill="#1e1b4b"/>
      <circle cx="46" cy="46" r="3" fill="white"/><circle cx="47" cy="46" r="1.5" fill="#1e1b4b"/>
      {/* Smile */}
      <path d="M34 53 Q40 58 46 53" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Stars */}
      <text x="14" y="38" fontSize="10">✨</text>
      <text x="56" y="38" fontSize="10">⭐</text>
    </svg>
  ),
  // Knight kid
  (color: string) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill={color}/>
      {/* Helmet */}
      <path d="M24 38 Q24 20 40 18 Q56 20 56 38 L56 44 Q56 50 40 52 Q24 50 24 44 Z" fill="#64748b"/>
      <rect x="30" y="34" width="20" height="8" rx="2" fill="#94a3b8"/>
      {/* Visor slit */}
      <rect x="32" y="37" width="16" height="2" rx="1" fill="#1e293b"/>
      {/* Plume */}
      <path d="M40 18 Q36 8 32 10 Q36 14 40 18" fill="#ef4444"/>
      <path d="M40 18 Q44 8 48 10 Q44 14 40 18" fill="#fbbf24"/>
      {/* Body */}
      <rect x="28" y="52" width="24" height="16" rx="4" fill="#64748b"/>
      <text x="32" y="64" fontSize="12">⚔️</text>
    </svg>
  ),
  // Dragon tamer
  (color: string) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill={color}/>
      {/* Hair */}
      <ellipse cx="40" cy="28" rx="16" ry="12" fill="#92400e"/>
      <path d="M24 28 Q20 20 26 16 Q28 24 24 28" fill="#92400e"/>
      <path d="M56 28 Q60 20 54 16 Q52 24 56 28" fill="#92400e"/>
      {/* Face */}
      <circle cx="40" cy="44" r="14" fill="#fde68a"/>
      {/* Eyes */}
      <circle cx="35" cy="42" r="3" fill="white"/><circle cx="36" cy="42" r="1.5" fill="#7c3aed"/>
      <circle cx="45" cy="42" r="3" fill="white"/><circle cx="46" cy="42" r="1.5" fill="#7c3aed"/>
      {/* Smile */}
      <path d="M35 50 Q40 55 45 50" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Mini dragon */}
      <text x="52" y="30" fontSize="14">🐉</text>
    </svg>
  ),
  // Scientist
  (color: string) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill={color}/>
      {/* Lab coat collar */}
      <path d="M26 62 L26 52 Q40 56 54 52 L54 62 Z" fill="white"/>
      {/* Face */}
      <circle cx="40" cy="42" r="15" fill="#fde68a"/>
      {/* Glasses */}
      <circle cx="34" cy="40" r="5" fill="none" stroke="#1e1b4b" strokeWidth="2"/>
      <circle cx="46" cy="40" r="5" fill="none" stroke="#1e1b4b" strokeWidth="2"/>
      <line x1="39" y1="40" x2="41" y2="40" stroke="#1e1b4b" strokeWidth="2"/>
      {/* Eyes behind glasses */}
      <circle cx="34" cy="40" r="2" fill="#1e1b4b"/>
      <circle cx="46" cy="40" r="2" fill="#1e1b4b"/>
      {/* Smile */}
      <path d="M35 49 Q40 54 45 49" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Hair */}
      <path d="M25 38 Q26 24 40 22 Q54 24 55 38" fill="#1e1b4b"/>
      <text x="54" y="28" fontSize="12">🔬</text>
    </svg>
  ),
  // Princess warrior
  (color: string) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill={color}/>
      {/* Crown */}
      <path d="M26 32 L28 22 L34 28 L40 18 L46 28 L52 22 L54 32 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1"/>
      <circle cx="40" cy="20" r="3" fill="#ec4899"/>
      <circle cx="28" cy="24" r="2" fill="#7c3aed"/>
      <circle cx="52" cy="24" r="2" fill="#7c3aed"/>
      {/* Face */}
      <circle cx="40" cy="46" r="14" fill="#fde68a"/>
      {/* Eyes */}
      <circle cx="35" cy="44" r="3" fill="white"/><circle cx="36" cy="44" r="1.5" fill="#ec4899"/>
      <circle cx="45" cy="44" r="3" fill="white"/><circle cx="46" cy="44" r="1.5" fill="#ec4899"/>
      {/* Rosy cheeks */}
      <circle cx="32" cy="49" r="3" fill="rgba(236,72,153,0.3)"/>
      <circle cx="48" cy="49" r="3" fill="rgba(236,72,153,0.3)"/>
      {/* Smile */}
      <path d="M35 52 Q40 57 45 52" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  // Space explorer
  (color: string) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill={color}/>
      {/* Helmet */}
      <circle cx="40" cy="40" r="22" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2"/>
      <circle cx="40" cy="40" r="16" fill="#bfdbfe"/>
      {/* Face inside helmet */}
      <circle cx="35" cy="38" r="2.5" fill="#1e1b4b"/>
      <circle cx="45" cy="38" r="2.5" fill="#1e1b4b"/>
      <circle cx="35.5" cy="37.5" r="0.8" fill="white"/>
      <circle cx="45.5" cy="37.5" r="0.8" fill="white"/>
      <path d="M35 44 Q40 48 45 44" stroke="#1e1b4b" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      {/* Antenna */}
      <line x1="40" y1="18" x2="40" y2="10" stroke="#94a3b8" strokeWidth="2"/>
      <circle cx="40" cy="9" r="3" fill="#06b6d4"/>
      <text x="54" y="22" fontSize="12">🚀</text>
    </svg>
  ),
]

const AVATAR_COLORS = ['#1e0a3c','#0a1a3c','#0a2a1a','#2a0a1a','#1a1a0a','#0a2a2a']

export function KidAvatar({ name, size = 64 }: { name: string; size?: number }) {
  const idx = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % AVATARS.length
  const colorIdx = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length
  const AvatarFn = AVATARS[idx]
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
      {AvatarFn(AVATAR_COLORS[colorIdx])}
    </div>
  )
}

export function MomAvatar({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#fdf2f8"/>
      {/* Hair */}
      <ellipse cx="40" cy="30" rx="18" ry="14" fill="#92400e"/>
      <path d="M22 34 Q18 50 22 58 Q26 52 26 44" fill="#92400e"/>
      <path d="M58 34 Q62 50 58 58 Q54 52 54 44" fill="#92400e"/>
      {/* Face */}
      <circle cx="40" cy="46" r="15" fill="#fde68a"/>
      {/* Eyes */}
      <circle cx="34" cy="44" r="3" fill="white"/><circle cx="35" cy="44" r="1.8" fill="#92400e"/>
      <circle cx="46" cy="44" r="3" fill="white"/><circle cx="47" cy="44" r="1.8" fill="#92400e"/>
      {/* Lashes */}
      <line x1="32" y1="41" x2="31" y2="39" stroke="#92400e" strokeWidth="1.2"/>
      <line x1="34" y1="41" x2="34" y2="39" stroke="#92400e" strokeWidth="1.2"/>
      <line x1="44" y1="41" x2="44" y2="39" stroke="#92400e" strokeWidth="1.2"/>
      <line x1="46" y1="41" x2="47" y2="39" stroke="#92400e" strokeWidth="1.2"/>
      {/* Rosy cheeks */}
      <circle cx="31" cy="49" r="3.5" fill="rgba(236,72,153,0.25)"/>
      <circle cx="49" cy="49" r="3.5" fill="rgba(236,72,153,0.25)"/>
      {/* Smile */}
      <path d="M34 52 Q40 58 46 52" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Crown */}
      <path d="M28 28 L30 20 L36 26 L40 16 L44 26 L50 20 L52 28 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1"/>
      <circle cx="40" cy="18" r="2.5" fill="#ec4899"/>
    </svg>
  )
}
