"use client"
import { useEffect, useState } from 'react'

export default function CertificatesPage() {
  const [items, setItems] = useState<{ lessonId: string, score: number, total: number }[]>([])

  useEffect(() => {
    const certs: { lessonId: string, score: number, total: number }[] = []
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('quiz:')) {
        const data = JSON.parse(localStorage.getItem(k) || '{}')
        if (data.score && data.total) certs.push({ lessonId: k.split(':')[1], score: data.score, total: data.total })
      }
    })
    setItems(certs)
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">????????</h1>
      <ul className="space-y-3">
        {items.length === 0 && <li className="text-sm text-gray-600">?? ???? ?????? ???.</li>}
        {items.map((c, i) => (
          <li key={i} className="p-4 bg-white border rounded flex items-center justify-between">
            <div>
              <p className="font-semibold">???: {c.lessonId}</p>
              <p className="text-sm text-gray-600">???????: {c.score} / {c.total}</p>
            </div>
            <button onClick={()=>window.print()} className="px-3 py-1 border rounded">????? ???????</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
