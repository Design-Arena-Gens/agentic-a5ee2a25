"use client"
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

export default function DashboardPage() {
  const [points, setPoints] = useState(0)
  const badges = useMemo(() => {
    const arr = [] as string[]
    if (points >= 50) arr.push('????? ????')
    if (points >= 150) arr.push('???? ??????????')
    if (points >= 300) arr.push('??? ??????')
    return arr
  }, [points])

  useEffect(() => {
    const p = Number(localStorage.getItem('points') || '0')
    setPoints(p)
  }, [])

  const notify = async () => {
    try {
      if (Notification && Notification.permission !== 'granted') await Notification.requestPermission()
      if (Notification && Notification.permission === 'granted') new Notification('?????!', { body: '???? ?????? ????? ??? ????? ?????.' })
    } catch {}
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">???? ??????</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg border">
          <h2 className="font-semibold mb-2">???????</h2>
          <p className="text-sm text-gray-600">???? ???????? ?????? ???????.</p>
          <div className="mt-2 text-sm">?????? ??????: <span>{points}</span></div>
          <div className="mt-1 text-sm">???????: <span>{badges.join('? ') || '?'}</span></div>
          <button onClick={notify} className="mt-3 px-3 py-1 border rounded">????? ??????</button>
        </div>
        <div className="p-4 bg-white rounded-lg border">
          <h2 className="font-semibold mb-2">???????? ????????</h2>
          <ul className="list-disc pr-6 text-sm text-gray-700">
            <li><Link href="/courses/react-fundamentals" className="text-brand-700">??????? React</Link></li>
            <li><Link href="/courses/next-advanced" className="text-brand-700">Next.js ?????</Link></li>
          </ul>
        </div>
        <div className="p-4 bg-white rounded-lg border">
          <h2 className="font-semibold mb-2">???????? ?????????</h2>
          <Link href="/review" className="text-brand-700 hover:underline">???? ???? ??????</Link>
          <div className="mt-3">
            <Link href="/analytics" className="text-sm text-gray-700 underline">??????? ??????</Link>
          </div>
          <div className="mt-2">
            <Link href="/payments" className="text-sm text-gray-700 underline">?????????</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
