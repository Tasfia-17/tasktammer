import { NextRequest, NextResponse } from 'next/server'
const API_KEY = 'sk-nAlDD07hAMNOq0L2yJTDNPnSDAf6kEASZasf9eXZkm_6VIQVISAxXfOp7f1VUBct'
const BASE = 'https://yce-api-01.makeupar.com'
export async function POST(req: NextRequest) {
  try {
    const { src_file_id, impact_score } = await req.json()
    const e = Math.min(1, Math.max(0.1, impact_score ?? 0.8))
    const res = await fetch(`${BASE}/s2s/v2.0/task/skin-simulation`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ src_file_id, wrinkle: e, radiance: e, acne: e, redness: e, texture: e, eye_bags: e, dark_circle: e, pores: e, spots: e })
    })
    return NextResponse.json(await res.json())
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }) }
}
