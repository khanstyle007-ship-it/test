import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  // 임시 인증 스텁: 쿼리 ?auth=1 이 있으면 통과
  const url = new URL(req.url)
  const isAuthed = url.searchParams.get('auth') === '1'

  const protectedPaths = ['/today', '/dashboard', '/admin']
  const isProtected = protectedPaths.some(p => url.pathname.startsWith(p))

  if (isProtected && !isAuthed) {
    const login = new URL('/login', req.url)
    return NextResponse.redirect(login)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico).*)']
}

