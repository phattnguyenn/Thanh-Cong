import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { ElementType, ReactNode } from 'react'

interface PillButtonProps {
  variant?: 'primary' | 'outline'
  icon?: ElementType
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
  fullWidth?: boolean
  mini?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export default function PillButton({
  variant = 'primary',
  icon: Icon = ArrowUpRight,
  children,
  onClick,
  href,
  className,
  fullWidth,
  mini,
  type = 'button',
}: PillButtonProps) {
  const isPrimary = variant === 'primary'

  const inner = (
    <span
      className={cn(
        'group inline-flex items-center gap-1 cursor-pointer select-none',
        fullWidth && 'w-full justify-center',
        className
      )}
    >
      <span
        className={cn(
          'inline-flex items-center rounded-full font-mono uppercase tracking-[0.08em] transition-all duration-300',
          mini ? 'px-4 py-2 text-[11px]' : 'px-7 py-3.5 text-[13px]',
          isPrimary
            ? 'bg-accent text-white'
            : 'bg-transparent border border-bg-tertiary text-ink group-hover:border-accent'
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110',
          mini ? 'w-8 h-8' : 'w-11 h-11',
          isPrimary
            ? 'bg-accent text-white'
            : 'bg-transparent border border-bg-tertiary text-ink group-hover:border-accent'
        )}
      >
        <Icon size={mini ? 13 : 17} />
      </span>
    </span>
  )

  if (href) {
    const isExternal = /^https?:\/\//i.test(href) || href.startsWith('tel:') || href.startsWith('mailto:')
    if (isExternal) {
      return (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className={fullWidth ? 'w-full block' : 'inline-block'}
        >
          {inner}
        </a>
      )
    }
    return (
      <Link href={href} className={fullWidth ? 'w-full block' : 'inline-block'}>
        {inner}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn('inline-block', fullWidth && 'w-full')}
    >
      {inner}
    </button>
  )
}
