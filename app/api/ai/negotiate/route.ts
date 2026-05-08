import { NextRequest, NextResponse } from 'next/server'
import questsData from '@/data/quests.json'

export async function POST(req: NextRequest) {
  const { argument, rule, xp, questTitle } = await req.json()
  const responses = questsData.negotiationResponses
  // Match by keyword
  const lower = (argument || '').toLowerCase()
  const match = responses.find(r =>
    lower.includes(r.trigger) ||
    (r.trigger === 'unfair' && (lower.includes('not fair') || lower.includes('unfair'))) ||
    (r.trigger === 'hard' && (lower.includes('hard') || lower.includes('difficult') || lower.includes("can't"))) ||
    (r.trigger === 'boring' && (lower.includes('boring') || lower.includes('hate'))) ||
    (r.trigger === 'why' && (lower.includes('why') || lower.includes('reason'))) ||
    (r.trigger === 'later' && (lower.includes('later') || lower.includes('tomorrow') || lower.includes('after')))
  ) || responses[Math.floor(Math.random() * responses.length)]

  const response = match.response
    .replace('{rule}', rule || 'Everyone helps, everyone benefits.')
    .replace('{xp}', String(xp || 50))
    .replace('{quest}', questTitle || 'this quest')

  return NextResponse.json({ response })
}
