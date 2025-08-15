import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/nav'

export const metadata: Metadata = {
  title: 'Project A | 치매예방 행동 플랫폼',
  description: '고령자의 일상 속 치매 예방 행동을 유도하는 모바일 웹 서비스'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Nav />
        {children}
      </body>
    </html>
  )
}

