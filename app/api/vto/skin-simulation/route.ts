import { NextRequest, NextResponse } from 'next/server'

const API_KEY = 'sk-nAlDD07hAMNOq0L2yJTDNPnSDAf6kEASZasf9eXZkm_6VIQVISAxXfOp7f1VUBct'
const BASE = 'https://yce-api-01.makeupar.com'

export async function POST(req: NextRequest) {
  try {
    const { src_file_id, src_file_url, impact_score } = await req.json()
    const effect = Math.min(1, Math.max(0.1, impact_score ?? 0.7))

    // Correct API format: flat top-level fields, each 0.0–1.0
    const body: Record<string, any> = {
      wrinkle:     effect,
      radiance:    effect,
      acne:        effect,
      redness:     effect,
      texture:     effect,
      eye_bags:    effect,
      dark_circle: effect,
      pores:       effect,
      spots:       effect,
    }
    if (src_file_id) body.src_file_id = src_file_id
    else if (src_file_url) body.src_file_url = src_file_url

    const res = await fetch(`${BASE}/s2s/v2.0/task/skin-simulation`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    const data = await res.json()
    console.log('Skin simulation:', JSON.stringify(data).slice(0, 200))
    return NextResponse.json(data)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
