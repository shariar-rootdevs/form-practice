import { NextResponse } from 'next/server'
import db from '../../../../db.json'
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url) // query params
  const email = searchParams.get('email') // ?email=xyz

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 })
  }

  const exists = db.some(user => user.email === email)
  return NextResponse.json({ exists })
}
