"use client"
import { useEffect, useRef, useState } from 'react'

export default function ChatPage() {
  const [messages, setMessages] = useState<{ from: 'me'|'coach', text: string }[]>([])
  const [text, setText] = useState('')
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(()=>{
    const saved = localStorage.getItem('chat:messages')
    if (saved) setMessages(JSON.parse(saved))
  },[])

  useEffect(()=>{
    localStorage.setItem('chat:messages', JSON.stringify(messages))
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  },[messages])

  const send = () => {
    if (!text.trim()) return
    const t = text.trim()
    setText('')
    setMessages(prev => [...prev, { from: 'me', text: t }])
    setTimeout(()=>{
      setMessages(prev => [...prev, { from: 'coach', text: `?? ????????: ${t}` }])
    }, 800)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">??????? ????????</h1>
      <div className="h-[60vh] overflow-y-auto bg-white border rounded p-3 space-y-2">
        {messages.map((m,i)=>(
          <div key={i} className={`max-w-[70%] px-3 py-2 rounded ${m.from==='me'?'ml-auto bg-brand-600 text-white':'bg-gray-100'}`}>
            {m.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex gap-2 mt-3">
        <input value={text} onChange={e=>setText(e.target.value)} className="border rounded px-2 py-1 w-full" placeholder="???? ??????" />
        <button onClick={send} className="px-3 py-1 bg-brand-600 text-white rounded">?????</button>
      </div>
    </div>
  )
}
