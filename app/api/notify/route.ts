import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { title, body } = await req.json()
  return NextResponse.json({ ok: true, title, body })
}
