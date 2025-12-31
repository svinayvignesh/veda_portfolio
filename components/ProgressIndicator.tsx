'use client'

interface ProgressIndicatorProps {
  total: number
  current: number
}

export function ProgressIndicator({ total, current }: ProgressIndicatorProps) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`
            w-1 h-8 transition-all duration-500 rounded-full
            ${index === current ? 'bg-accent h-12' : 'bg-fg/10 dark:bg-fg-inverted/10'}
          `}
        />
      ))}
    </div>
  )
}
