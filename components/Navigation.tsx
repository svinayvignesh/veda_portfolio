'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/ThemeToggle'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: site.nav.introduction, href: '/' },
    { label: site.nav.portfolio, href: '/portfolio' },
    { label: site.nav.contact, href: '/contact' },
  ]

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-bg/80 dark:bg-bg-dark/80 backdrop-blur-md py-4 shadow-sm'
            : 'bg-transparent py-6'
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-serif font-bold text-fg dark:text-fg-inverted hover:text-accent transition-colors"
          >
            VB
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative text-small uppercase transition-colors',
                    isActive
                      ? 'text-fg dark:text-fg-inverted'
                      : 'text-fg/60 dark:text-fg-inverted/60 hover:text-fg dark:hover:text-fg-inverted'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent" />
                  )}
                </Link>
              )
            })}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="w-8 h-8 flex flex-col justify-center gap-1.5 focus:outline-none"
              aria-label="Toggle menu"
            >
              <span className={cn('block h-0.5 w-full bg-fg dark:bg-fg-inverted transition-all', isMobileOpen && 'rotate-45 translate-y-2')} />
              <span className={cn('block h-0.5 w-full bg-fg dark:bg-fg-inverted transition-all', isMobileOpen && 'opacity-0')} />
              <span className={cn('block h-0.5 w-full bg-fg dark:bg-fg-inverted transition-all', isMobileOpen && '-rotate-45 -translate-y-2')} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-bg dark:bg-bg-dark md:hidden transition-all duration-500 ease-in-out',
          isMobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  'text-h2 font-serif font-bold transition-colors',
                  isActive ? 'text-fg dark:text-fg-inverted' : 'text-fg/40 dark:text-fg-inverted/40 hover:text-fg dark:hover:text-fg-inverted'
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
