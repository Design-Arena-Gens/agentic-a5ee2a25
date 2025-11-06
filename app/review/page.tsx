"use client"
import { useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'

type Card = { id: string, q: string, a: string, due: number, interval: number, ease: number }

function getDeck(): Card[] {
  const saved = localStorage.getItem('sr:deck')
  if (saved) return JSON.parse(saved)
  const base: Card[] = [
    { id: 'c1', q: '?? ?? JSX?', a: '???? ?????? UI ???? JS', due: Date.now(), interval: 1, ease: 2.5 },
    { id: 'c2', q: '????? useState?', a: '????? ???? ?????', due: Date.now(), interval: 1, ease: 2.5 }
  ]
  localStorage.setItem('sr:deck', JSON.stringify(base))
  return base
}

function schedule(card: Card, grade: 'again'|'hard'|'good'|'easy'): Card {
  let ease = card.ease
  let interval = card.interval
  if (grade === 'again') {
    interval = 1
  } else if (grade === 'hard') {
    ease = Math.max(1.3, ease - 0.15)
    interval = Math.max(1, Math.round(interval * 1.2))
  } else if (grade === 'good') {
    interval = Math.round(interval * ease)
  } else {
    ease += 0.15
    interval = Math.round(interval * (ease + 0.5))
  }
  const due = Date.now() + interval * 24 * 60 * 60 * 1000
  return { ...card, ease, interval, due }
}

export default function ReviewPage() {
  const [deck, setDeck] = useState<Card[]>([])
  useEffect(()=>{ setDeck(getDeck()) },[])

  const dueCards = useMemo(()=> deck.filter(c => c.due <= Date.now()), [deck])
  const current = dueCards[0]

  const answer = (g: 'again'|'hard'|'good'|'easy') => {
    if (!current) return
    const updated = deck.map(c => c.id===current.id? schedule(c, g): c)
    setDeck(updated)
    localStorage.setItem('sr:deck', JSON.stringify(updated))
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">?????? ???????</h1>
      {!current ? (
        <div className="p-4 bg-white border rounded">?? ?????? ?????? ????. ??? ??????.</div>
      ) : (
        <div className="p-4 bg-white border rounded">
          <p className="font-semibold mb-2">{current.q}</p>
          <details className="mb-3"><summary className="cursor-pointer">????? ???????</summary><p className="mt-2 text-gray-800">{current.a}</p></details>
          <div className="flex gap-2">
            <button onClick={()=>answer('again')} className="px-3 py-1 border rounded">??? ????</button>
            <button onClick={()=>answer('hard')} className="px-3 py-1 border rounded">???</button>
            <button onClick={()=>answer('good')} className="px-3 py-1 border rounded">???</button>
            <button onClick={()=>answer('easy')} className="px-3 py-1 border rounded">???</button>
          </div>
          <p className="mt-3 text-sm text-gray-600">?????? ??????: {dayjs(current.due).format('YYYY-MM-DD')}</p>
        </div>
      )}
    </div>
  )
}
