import { draftMode } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  ;(await draftMode()).disable()
  const res = NextResponse.redirect(new URL('/', req.nextUrl.origin))
  res.headers.set('cache-control', 'no-store')
  return res
}
