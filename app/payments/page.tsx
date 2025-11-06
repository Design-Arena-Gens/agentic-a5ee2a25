"use client"
import { useEffect, useState } from 'react'

export default function PaymentsPage() {
  const [purchased, setPurchased] = useState(false)

  useEffect(()=>{
    setPurchased(localStorage.getItem('purchased:all') === '1')
  },[])

  const buy = async () => {
    const link = process.env.NEXT_PUBLIC_PAYMENT_LINK
    if (link) {
      window.location.href = link
      return
    }
    // Mock purchase fallback
    localStorage.setItem('purchased:all', '1')
    setPurchased(true)
    alert('??? ????? ?????? (??? ??????).')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">?????????</h1>
      <div className="p-4 bg-white border rounded">
        <p className="mb-3">???? ?????? ?????? ??? ???? ???????.</p>
        {purchased ? (
          <div className="text-green-700">?? ??????. ?????? ????????!</div>
        ) : (
          <button onClick={buy} className="px-4 py-2 bg-brand-600 text-white rounded">???? ????</button>
        )}
      </div>
    </div>
  )
}
