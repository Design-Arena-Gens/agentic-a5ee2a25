"use client"
import { useEffect, useMemo, useState } from 'react'

function getEvents(): { type: string, at: number, meta?: any }[] {
  try { return JSON.parse(localStorage.getItem('events') || '[]') } catch { return [] }
}

export default function AnalyticsPage() {
  const [events, setEvents] = useState<{ type: string, at: number, meta?: any }[]>([])
  useEffect(()=>{ setEvents(getEvents()) }, [])

  const counts = useMemo(()=>{
    const map = new Map<string, number>()
    for (const e of events) map.set(e.type, (map.get(e.type)||0)+1)
    return Array.from(map.entries())
  }, [events])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">??????? ??????</h1>
      <div className="p-4 bg-white border rounded">
        <h2 className="font-semibold mb-2">???????</h2>
        <ul className="list-disc pr-6 text-sm text-gray-700">
          {counts.map(([t,c])=> <li key={t}>{t}: {c}</li>)}
          {counts.length===0 && <li>?? ?????? ???.</li>}
        </ul>
      </div>
    </div>
  )
}
