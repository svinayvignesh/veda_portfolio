import { site } from '@/lib/content'

export function Footer() {
  return (
    <footer className="border-t border-fg/5 dark:border-fg-inverted/5 py-12 bg-bg dark:bg-bg-dark">
      <div className="container mx-auto px-6 text-center">
        <p className="text-meta opacity-40">{site.footer.copyright}</p>
      </div>
    </footer>
  )
}
