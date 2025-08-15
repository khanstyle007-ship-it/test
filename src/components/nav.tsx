import Link from 'next/link'

export function Nav() {
  const items = [
    { href: { pathname: '/' }, label: '홈' },
    { href: { pathname: '/today', query: { auth: '1' } }, label: '오늘' },
    { href: { pathname: '/dashboard', query: { auth: '1' } }, label: '대시보드' },
    { href: { pathname: '/admin', query: { auth: '1' } }, label: '관리자' },
    { href: { pathname: '/login' }, label: '로그인' }
  ] as const
  return (
    <nav className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-md px-4 py-3 flex gap-3 text-sm">
        {items.map(i => (
          <Link key={i.label} href={i.href} className="text-slate-700 hover:text-brand-700">
            {i.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

