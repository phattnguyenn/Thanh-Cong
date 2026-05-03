import { cn } from '@/lib/utils'

interface MarqueeProps {
  items: string[]
  speed?: 'fast' | 'medium' | 'slow'
  className?: string
  itemClassName?: string
  separatorClassName?: string
  separator?: string
}

export default function Marquee({ items, speed = 'medium', className, itemClassName, separatorClassName, separator = '●' }: MarqueeProps) {
  const all = [...items, ...items]
  const cls = speed === 'fast' ? 'animate-ticker-fast' : speed === 'slow' ? 'animate-ticker-slow' : 'animate-ticker-medium'

  return (
    <div className={cn('overflow-hidden', className)}>
      <div className={cn('flex whitespace-nowrap', cls)}>
        {all.map((item, i) => (
          <span key={i} className={cn('inline-flex items-center flex-shrink-0', itemClassName)}>
            {item}
            <span className={cn('mx-10 text-sm', separatorClassName ?? 'text-accent')} aria-hidden>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
