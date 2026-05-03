import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface RevealTextProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function RevealText({ children, className }: RevealTextProps) {
  return <div className={cn(className)}>{children}</div>
}
