"use client"
import { useEffect, useState } from 'react'

type Thread = { id: string, title: string, messages: { author: string, text: string, at: number }[] }

export default function ForumPage() {
  const [threads, setThreads] = useState<Thread[]>([])
  const [title, setTitle] = useState('')

  useEffect(()=>{
    const saved = localStorage.getItem('forum:threads')
    if (saved) setThreads(JSON.parse(saved))
  },[])

  useEffect(()=>{
    localStorage.setItem('forum:threads', JSON.stringify(threads))
  },[threads])

  const addThread = () => {
    if (!title.trim()) return
    setThreads(prev => [{ id: String(Date.now()), title: title.trim(), messages: [] }, ...prev])
    setTitle('')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">???????</h1>
      <div className="flex gap-2 mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="????? ???????" className="border rounded px-2 py-1 w-full" />
        <button onClick={addThread} className="px-3 py-1 bg-brand-600 text-white rounded">?????</button>
      </div>

      <ul className="space-y-3">
        {threads.map(t => (
          <li key={t.id} className="p-4 bg-white border rounded">
            <details>
              <summary className="cursor-pointer font-semibold">{t.title}</summary>
              <ThreadView thread={t} onUpdate={(u)=>setThreads(prev=>prev.map(x=>x.id===t.id?u:x))} />
            </details>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ThreadView({ thread, onUpdate }: { thread: Thread, onUpdate: (t: Thread)=>void }) {
  const [text, setText] = useState('')
  const add = () => {
    if (!text.trim()) return
    onUpdate({ ...thread, messages: [...thread.messages, { author: '???', text: text.trim(), at: Date.now() }] })
    setText('')
  }
  return (
    <div className="mt-3 space-y-3">
      <ul className="space-y-2">
        {thread.messages.map((m,i)=>(
          <li key={i} className="text-sm text-gray-800 flex items-start gap-2">
            <span className="font-semibold">{m.author}:</span>
            <span>{m.text}</span>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} className="border rounded px-2 py-1 w-full" placeholder="??? ????" />
        <button onClick={add} className="px-3 py-1 border rounded">?????</button>
      </div>
    </div>
  )
}
