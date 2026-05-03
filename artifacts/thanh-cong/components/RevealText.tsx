'use client'
import { motion } from 'framer-motion'
import { defaultViewport } from '@/lib/motion'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface RevealTextProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function RevealText({ children, className, delay = 0 }: RevealTextProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={defaultViewport}
      transition={{ duration: 1.0, ease: 'easeOut', delay }}
      className={cn('overflow-visible', className)}
    >
      {children}
    </motion.div>
  )
}
