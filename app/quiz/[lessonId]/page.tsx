"use client"
import { useMemo, useState } from 'react'
import Link from 'next/link'

type Question =
  | { type: 'mcq', q: string, options: string[], a: number }
  | { type: 'bool', q: string, a: boolean }
  | { type: 'short', q: string, a: string }

const BANK: Record<string, Question[]> = {
  'intro-react': [
    { type: 'mcq', q: 'React ??...', options: ['????', '?????', '???'], a: 1 },
    { type: 'bool', q: 'JSX ?? ?????? ??????????', a: true },
    { type: 'short', q: '?? ?? hook ???????', a: 'useState' }
  ],
  'components': [
    { type: 'mcq', q: '??????? ???? ?????...', options: ['HTML ????', 'JSX', 'CSS'], a: 1 },
    { type: 'bool', q: 'props ????? ??????? ???? ???????', a: false },
    { type: 'short', q: 'Hook ?????? ????????? ????????', a: 'useEffect' }
  ]
}

export default function QuizPage({ params }: { params: { lessonId: string } }) {
  const questions = useMemo(() => BANK[params.lessonId] ?? BANK['intro-react'], [params.lessonId])
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answer, setAnswer] = useState<any>(null)
  const [done, setDone] = useState(false)

  const q = questions[index]

  const submit = () => {
    let correct = false
    if (q.type === 'mcq') correct = answer === q.a
    if (q.type === 'bool') correct = answer === q.a
    if (q.type === 'short') correct = (String(answer||'').trim().toLowerCase() === q.a.toLowerCase())

    if (correct) setScore(s => s + 1)

    if (index + 1 < questions.length) {
      setIndex(i => i + 1)
      setAnswer(null)
    } else {
      setDone(true)
      const key = `quiz:${params.lessonId}`
      localStorage.setItem(key, JSON.stringify({ score: correct ? score + 1 : score, total: questions.length }))
      const pointsKey = 'points'
      const current = Number(localStorage.getItem(pointsKey) || '0')
      localStorage.setItem(pointsKey, String(current + (correct ? 20 : 10)))
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">??????: {params.lessonId}</h1>
        <Link className="text-brand-700" href={`/lesson/${params.lessonId}`}>???? ?????</Link>
      </div>

      {done ? (
        <div className="p-6 bg-white border rounded text-center">
          <p className="mb-2">????? ????????</p>
          <p className="text-lg">???????: {score} / {questions.length}</p>
          <Link href="/certificates" className="inline-block mt-4 text-brand-700">??? ????????</Link>
        </div>
      ) : (
        <div className="p-6 bg-white border rounded">
          <p className="font-semibold mb-3">{q.q}</p>
          {q.type === 'mcq' && (
            <div className="space-y-2">
              {q.options.map((opt, i) => (
                <label key={i} className="flex items-center gap-2">
                  <input type="radio" name="mcq" checked={answer===i} onChange={()=>setAnswer(i)} />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          )}
          {q.type === 'bool' && (
            <div className="flex gap-4">
              <button onClick={()=>setAnswer(true)} className={`px-3 py-1 border rounded ${answer===true? 'bg-brand-600 text-white': 'bg-white'}`}>????</button>
              <button onClick={()=>setAnswer(false)} className={`px-3 py-1 border rounded ${answer===false? 'bg-brand-600 text-white': 'bg-white'}`}>???</button>
            </div>
          )}
          {q.type === 'short' && (
            <input className="border rounded px-2 py-1 w-full max-w-md" placeholder="???? ??????" value={answer||''} onChange={e=>setAnswer(e.target.value)} />
          )}

          <div className="mt-4">
            <button onClick={submit} className="px-4 py-2 bg-brand-600 text-white rounded">??????</button>
          </div>
        </div>
      )}
    </div>
  )
}
