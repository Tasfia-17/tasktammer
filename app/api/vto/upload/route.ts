import { NextRequest, NextResponse } from 'next/server'

const API_KEY = 'sk-nAlDD07hAMNOq0L2yJTDNPnSDAf6kEASZasf9eXZkm_6VIQVISAxXfOp7f1VUBct'
const BASE = 'https://yce-api-01.makeupar.com'

const FILE_ENDPOINT: Record<string, string> = {
  'skin-analysis':   'skin-analysis',
  'skin-simulation': 'skin-simulation',
  'makeup-vto':      'makeup-vto',
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    const apiName = (formData.get('api') as string) || 'skin-simulation'
    const endpoint = FILE_ENDPOINT[apiName] || apiName

    if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 })

    const uploadRes = await fetch(`${BASE}/s2s/v2.0/file/${endpoint}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ files: [{ file_name: file.name || 'photo.jpg', file_size: file.size, content_type: file.type || 'image/jpeg' }] })
    })
    if (!uploadRes.ok) return NextResponse.json({ error: await uploadRes.text() }, { status: uploadRes.status })

    const uploadData = await uploadRes.json()
    const fileInfo = uploadData?.data?.files?.[0]
    if (!fileInfo) return NextResponse.json({ error: 'No file info', raw: uploadData }, { status: 500 })

    const { file_id, requests } = fileInfo
    const putUrl = requests?.[0]?.url
    if (!putUrl) return NextResponse.json({ error: 'No upload URL' }, { status: 500 })

    const buffer = await file.arrayBuffer()
    const putRes = await fetch(putUrl, {
      method: 'PUT', body: buffer,
      headers: { 'Content-Type': file.type || 'image/jpeg', 'Content-Length': file.size.toString() }
    })
    if (!putRes.ok) return NextResponse.json({ error: 'PUT failed: ' + await putRes.text() }, { status: 500 })

    return NextResponse.json({ file_id })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
