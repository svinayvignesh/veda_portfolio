'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'
import { cn } from '@/lib/utils'

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  strength?: number
}

export function MagneticButton({
  children,
  className,
  strength = 0.3,
  ...props
}: MagneticButtonProps) {
  const ref = useMagnetic({ strength })

  return (
    <div ref={ref} className="inline-block transition-transform duration-200 ease-out">
      <button
        className={cn(
          'px-10 py-4 text-small uppercase bg-fg dark:bg-fg-inverted text-bg dark:text-bg-dark hover:scale-105 transition-all duration-300 active:scale-95 shadow-lg',
          className
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  )
}
