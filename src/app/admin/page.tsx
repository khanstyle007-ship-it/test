export default function AdminHomePage() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <h2 className="mb-4 text-xl font-semibold">관리자 대시보드</h2>
      <div className="space-y-3">
        <div className="rounded-lg border p-4">
          <div className="text-sm text-slate-600">사용자 관리(목업)</div>
          <div className="mt-2 h-16 rounded bg-slate-100" />
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-slate-600">활동 데이터 조회(목업)</div>
          <div className="mt-2 h-16 rounded bg-slate-100" />
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-slate-600">포인트 정책(목업)</div>
          <div className="mt-2 h-16 rounded bg-slate-100" />
        </div>
      </div>
    </main>
  )
}

