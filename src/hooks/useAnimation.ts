'use client'
import { useEffect, useRef, useState } from 'react'

// Fade-in saat masuk viewport
export function useFadeIn(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1, rootMargin: '50px', ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

// Staggered animation untuk list items
export function useStagger(count: number, delayMs = 100) {
  return Array.from({ length: count }, (_, i) => ({
    style: { animationDelay: `${i * delayMs}ms`, opacity: 0, animation: 'fadeInUp 0.5s forwards' },
  }))
}

// Scroll progress (untuk progress bar atau parallax)
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}

// Typewriter effect
export function useTypewriter(text: string, speed = 50) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    let i = 0
    const timer = setInterval(() => {
      if (i < text.length) { setDisplayed(text.slice(0, ++i)) }
      else clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed])

  return displayed
}

// Counter animation
export function useCounter(end: number, duration = 1500) {
  const [count, setCount] = useState(0)
  const { ref, visible } = useFadeIn()

  useEffect(() => {
    if (!visible) return
    let start = 0
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [visible, end, duration])

  return { ref, count }
}
