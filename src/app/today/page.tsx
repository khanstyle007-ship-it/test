"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Activity = {
  key: string
  label: string
  points: number
}

const PRESET_ACTIVITIES: Activity[] = [
  { key: 'walk', label: '산책', points: 10 },
  { key: 'read', label: '독서', points: 8 },
  { key: 'talk', label: '대화', points: 6 },
  { key: 'puzzle', label: '퍼즐', points: 7 }
]

export default function TodayPage() {
  const [log, setLog] = useState<{ key: string; at: string; pts: number }[]>([])
  const [total, setTotal] = useState(0)

  const add = (a: Activity) => {
    const entry = { key: a.key, at: new Date().toISOString(), pts: a.points }
    setLog(prev => [entry, ...prev])
    setTotal(prev => prev + a.points)
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <h2 className="mb-4 text-xl font-semibold">오늘의 행동</h2>
      <div className="mb-6 rounded-lg border p-4">
        <div className="mb-2 text-sm text-slate-600">오늘의 미션</div>
        <div className="font-medium">15분 산책하기</div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {PRESET_ACTIVITIES.map(a => (
          <Button key={a.key} onClick={() => add(a)} className="h-12">
            {a.label} +{a.points}
          </Button>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-sm text-slate-600">오늘 적립 포인트</div>
          <div className="text-lg font-semibold">{total}p</div>
        </div>
        <ul className="space-y-2 text-sm">
          {log.map((e, i) => (
            <li key={i} className="rounded-md border p-3">
              <div className="flex items-center justify-between">
                <span>{PRESET_ACTIVITIES.find(a => a.key === e.key)?.label}</span>
                <span className="font-medium">+{e.pts}p</span>
              </div>
              <div className="text-xs text-slate-500">{new Date(e.at).toLocaleTimeString()}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

