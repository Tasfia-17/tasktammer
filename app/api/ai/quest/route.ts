import { NextRequest, NextResponse } from 'next/server'
import questsData from '@/data/quests.json'

export async function POST(req: NextRequest) {
  const { chore, kidName } = await req.json()
  const templates = questsData.questTemplates
  const match = templates.find(t => t.chore === chore) || templates[Math.floor(Math.random() * templates.length)]
  // Personalize with kid's name
  return NextResponse.json({
    title: match.title,
    desc: match.desc.replace('you', kidName || 'you').replace('You', kidName || 'You'),
    emoji: match.emoji,
    xp: match.xp,
    rarity: match.rarity,
  })
}
