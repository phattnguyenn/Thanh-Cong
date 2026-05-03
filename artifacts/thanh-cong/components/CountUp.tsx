'use client'

interface CountUpProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}

export default function CountUp({ end, suffix = '', prefix = '' }: CountUpProps) {
  return (
    <span>
      {prefix}
      {end.toLocaleString()}
      {suffix}
    </span>
  )
}
