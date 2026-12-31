import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Check, Copy, FileText } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons'

export const Contact = () => {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: easeCurve,
      },
    },
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.socials.email)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      setCopied(true)
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
        copyTimerRef.current = null
      }, 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <Section id="contact">
      <Container>
        <m.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          className="max-w-2xl space-y-8"
        >
          <SectionHeading
            title="Contact"
            subtitle="Open to connecting about software engineering, quantitative research, and technical collaborations."
            className="mb-0 md:mb-0"
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="md"
              href={`mailto:${portfolioData.socials.email}`}
              className="text-xs tracking-wider uppercase font-semibold px-5 py-2.5"
            >
              <MailIcon size={15} className="mr-2" aria-hidden="true" />
              {portfolioData.socials.email}
            </Button>

            <Button
              variant="secondary"
              size="md"
              onClick={handleCopyEmail}
              className="text-xs tracking-wider uppercase font-semibold px-4 py-2.5"
            >
              {copied ? (
                <>
                  <Check size={14} className="mr-1.5 text-accent" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} className="mr-1.5" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 border-t border-border-subtle">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <GitHubIcon size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <LinkedInIcon size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={portfolioData.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <FileText size={16} className="stroke-[1.5]" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </m.div>
      </Container>
    </Section>
  )
}

export default Contact
