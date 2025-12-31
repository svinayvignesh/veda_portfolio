'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'px-8 py-3 text-small uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'primary' &&
          'bg-fg dark:bg-fg-inverted text-bg dark:text-bg-dark hover:bg-fg/90 dark:hover:bg-fg-inverted/90 active:scale-95',
        variant === 'secondary' &&
          'border border-fg dark:border-fg-inverted text-fg dark:text-fg-inverted hover:bg-fg dark:hover:bg-fg-inverted hover:text-bg dark:hover:text-bg-dark active:scale-95',
        variant === 'ghost' &&
          'text-fg dark:text-fg-inverted hover:text-accent active:scale-95',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
