import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Project A</h1>
        <p className="text-slate-600">치매예방 행동 플랫폼 (MVP)</p>
      </header>

      <section className="grid gap-3">
        <Link href="/today" className="rounded-lg border p-4 hover:bg-slate-50">
          <div className="font-semibold">오늘의 행동</div>
          <div className="text-sm text-slate-600">미션 확인 및 행동 기록</div>
        </Link>
        <Link href="/dashboard" className="rounded-lg border p-4 hover:bg-slate-50">
          <div className="font-semibold">예방 대시보드</div>
          <div className="text-sm text-slate-600">주간 리포트, 그래프</div>
        </Link>
        <Link href="/admin" className="rounded-lg border p-4 hover:bg-slate-50">
          <div className="font-semibold">관리자</div>
          <div className="text-sm text-slate-600">사용자/활동/포인트 관리</div>
        </Link>
      </section>
    </main>
  )
}

