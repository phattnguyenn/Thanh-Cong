'use client'
import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}

export default function CountUp({ end, duration = 1.2, suffix = '', prefix = '' }: CountUpProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          observer.disconnect()

          const totalSteps = 60
          const stepDuration = (duration * 1000) / totalSteps
          let step = 0

          const timer = setInterval(() => {
            step++
            const progress = step / totalSteps
            const eased = 1 - Math.pow(1 - progress, 3)
            const next = Math.round(end * eased)
            setCount(next)
            if (step >= totalSteps) {
              clearInterval(timer)
              setCount(end)
            }
          }, stepDuration)
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}
