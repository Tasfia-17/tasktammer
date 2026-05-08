import { NextRequest, NextResponse } from 'next/server'
const API_KEY = 'sk-nAlDD07hAMNOq0L2yJTDNPnSDAf6kEASZasf9eXZkm_6VIQVISAxXfOp7f1VUBct'
const BASE = 'https://yce-api-01.makeupar.com'
export async function POST(req: NextRequest) {
  try {
    const { src_file_id } = await req.json()
    const res = await fetch(`${BASE}/s2s/v2.1/task/skin-analysis`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ src_file_id, dst_actions: ['hd_acne','hd_pore','hd_moisture','hd_redness','hd_texture','hd_wrinkle','hd_radiance','hd_oiliness','hd_eye_bag','hd_dark_circle','hd_firmness'], miniserver_args: { enable_mask_overlay: true } })
    })
    return NextResponse.json(await res.json())
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }) }
}
