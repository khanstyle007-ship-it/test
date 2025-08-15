export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <h2 className="mb-4 text-xl font-semibold">예방 대시보드</h2>
      <div className="grid gap-4">
        <div className="rounded-lg border p-4">
          <div className="text-sm text-slate-600">주간 활동 요약(목업)</div>
          <div className="mt-2 text-3xl font-bold">산책 4회 · 대화 2회</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-slate-600">점수 변화(목업)</div>
          <div className="mt-2 h-24 w-full rounded bg-slate-100" />
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-slate-600">습관 유지율(목업)</div>
          <div className="mt-2 h-24 w-full rounded bg-slate-100" />
        </div>
      </div>
    </main>
  )
}

