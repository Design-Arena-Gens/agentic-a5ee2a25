"use client"
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { logEvent } from '@/lib/analytics'

export function AppInit() {
  const pathname = usePathname()

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(()=>{})
    }
    const points = localStorage.getItem('points')
    if (!points) localStorage.setItem('points', '0')
  }, [])
  useEffect(() => {
    if (pathname) logEvent('pageview', { pathname })
  }, [pathname])
  return null
}
