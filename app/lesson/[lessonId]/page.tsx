"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const SAMPLE_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

type Note = { t: number, text: string }

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [notes, setNotes] = useState<Note[]>([])
  const [noteText, setNoteText] = useState('')

  useEffect(() => {
    const key = `notes:${params.lessonId}`
    const saved = localStorage.getItem(key)
    if (saved) setNotes(JSON.parse(saved))
  }, [params.lessonId])

  useEffect(() => {
    const key = `notes:${params.lessonId}`
    localStorage.setItem(key, JSON.stringify(notes))
  }, [notes, params.lessonId])

  const addNote = () => {
    const t = Math.floor(videoRef.current?.currentTime || 0)
    if (!noteText.trim()) return
    setNotes(prev => [...prev, { t, text: noteText.trim() }])
    setNoteText('')
  }

  const jumpTo = (t: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = t
      videoRef.current.play()
    }
  }

  const onRate = (r: number) => {
    setPlaybackRate(r)
    if (videoRef.current) videoRef.current.playbackRate = r
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">???: {params.lessonId}</h1>
        <Link href={`/quiz/${params.lessonId}`} className="text-brand-700">???????? ??? ????????</Link>
      </div>

      <div className="bg-black rounded-lg overflow-hidden">
        <video ref={videoRef} src={SAMPLE_VIDEO} controls className="w-full" preload="metadata" />
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-sm">???? ???????:</span>
        {[0.75, 1, 1.25, 1.5, 2].map(r => (
          <button key={r} onClick={() => onRate(r)} className={`px-2 py-1 border rounded ${playbackRate===r? 'bg-brand-600 text-white':'bg-white'}`}>{r}x</button>
        ))}
        <button onClick={() => navigator.serviceWorker?.controller?.postMessage({ type: 'CACHE_LESSON', id: params.lessonId, url: SAMPLE_VIDEO })} className="ml-auto px-3 py-1 border rounded bg-white">????? ????? ??? ?????</button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="md:col-span-2 p-4 bg-white border rounded">
          <h2 className="font-semibold mb-2">???????</h2>
          <div className="flex gap-2 mb-3">
            <input value={noteText} onChange={e=>setNoteText(e.target.value)} className="w-full border rounded px-2 py-1" placeholder="???? ??????" />
            <button onClick={addNote} className="px-3 py-1 bg-brand-600 text-white rounded">?????</button>
          </div>
          <ul className="space-y-2">
            {notes.map((n,i)=> (
              <li key={i} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">{n.text}</span>
                <button className="text-brand-700" onClick={()=>jumpTo(n.t)}>???????? ??? {n.t}s</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 bg-white border rounded">
          <h3 className="font-semibold mb-2">???????</h3>
          <p className="text-sm text-gray-600">??? ????? ????????.</p>
        </div>
      </div>
    </div>
  )
}
