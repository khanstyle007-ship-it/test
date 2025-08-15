"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState<'phone' | 'code' | 'done'>('phone')

  const requestCode = () => {
    if (!/^[0-9]{9,}$/.test(phone.replace(/\D/g, ''))) return alert('전화번호를 확인해주세요')
    setStep('code')
  }

  const verify = () => {
    if (code.length < 4) return alert('인증코드를 확인해주세요')
    setStep('done')
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <h2 className="mb-4 text-xl font-semibold">로그인</h2>
      {step === 'phone' && (
        <div className="space-y-3">
          <input
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="전화번호"
            inputMode="tel"
            className="w-full rounded-md border px-3 py-2"
          />
          <Button onClick={requestCode} className="w-full">
            인증코드 받기
          </Button>
        </div>
      )}
      {step === 'code' && (
        <div className="space-y-3">
          <input
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="인증코드"
            className="w-full rounded-md border px-3 py-2"
          />
          <Button onClick={verify} className="w-full">
            확인
          </Button>
        </div>
      )}
      {step === 'done' && <div>로그인 완료. 상단 메뉴에서 이동해주세요.</div>}
    </main>
  )
}

