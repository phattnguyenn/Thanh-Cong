'use client'

import { useEffect, useState } from 'react'

export function useDesktopMotion(minWidth = 1024): boolean {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mqWidth = window.matchMedia(`(min-width: ${minWidth}px)`)
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => setEnabled(mqWidth.matches && !mqMotion.matches)
    update()

    mqWidth.addEventListener('change', update)
    mqMotion.addEventListener('change', update)
    return () => {
      mqWidth.removeEventListener('change', update)
      mqMotion.removeEventListener('change', update)
    }
  }, [minWidth])

  return enabled
}
