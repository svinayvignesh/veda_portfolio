'use client'

import { site } from '@/lib/content'
import { Section } from '@/components/Section'
import { MagneticButton } from '@/components/MagneticButton'

export default function ContactPage() {
  return (
    <div className="bg-bg dark:bg-bg-dark min-h-screen">
      <Section className="pt-40 pb-20 flex flex-col justify-center min-h-screen">
        <div className="max-w-4xl mx-auto text-center space-y-24">
          <div className="space-y-8">
            <span className="text-meta">Get in touch</span>
            <h1 className="heading-display lowercase">Let&apos;s Connect</h1>
            <p className="text-h3 font-serif italic text-fg/60 dark:text-fg-inverted/60 max-w-2xl mx-auto">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <a
                href={`mailto:hello@vedantibhat.com`}
                className="text-h2 md:text-h1 font-serif text-fg dark:text-fg-inverted hover:text-accent transition-colors break-all underline decoration-accent/20"
              >
                hello@vedantibhat.com
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 pt-8">
              {Object.entries(site.social.links).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <span className="text-h3 font-serif capitalize transition-colors group-hover:text-accent">
                    {key}
                  </span>
                  <span className="absolute -bottom-2 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
                </a>
              ))}
            </div>

            <div className="pt-12">
              <MagneticButton onClick={() => window.open('/Vedanti Bhat Resume.pdf', '_blank')}>
                {site.social.cvLabel}
              </MagneticButton>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
