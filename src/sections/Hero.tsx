import { m, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons'
import { portfolioData } from '@/constants/portfolioData'
import { getScrollBehavior } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Container } from '@/layouts/Container'
import { Badge } from '@/components/ui/Badge'

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion()

  // Handler to scroll smoothly to the projects section
  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault()
    const projectsSection = document.getElementById('projects')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: getScrollBehavior() })
    }
  }

  // Animation variants supporting accessibility controls
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08, // fast sequential stagger
        delayChildren: 0.15
      }
    }
  }

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 8
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: easeCurve
      }
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] flex items-center justify-center bg-background py-12 pb-20 md:py-16 md:pb-24 overflow-hidden"
    >
      <Container>
        <m.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-6 md:space-y-8"
        >
          {/* Status Badge */}
          {portfolioData.statusBadge.active && (
            <m.div variants={itemVariants}>
              <Badge variant="default" className="px-3 py-1 font-mono text-[10px] tracking-wider uppercase bg-surface/30">
                {portfolioData.statusBadge.label}
              </Badge>
            </m.div>
          )}

          {/* Name & Headline Title Stack */}
          <div className="space-y-3">
            <m.p
              variants={itemVariants}
              className="text-xs md:text-sm font-semibold tracking-widest text-accent uppercase font-sans"
            >
              Hi, I am
            </m.p>
            <m.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary font-sans leading-none"
            >
              {portfolioData.name}
            </m.h1>
            <m.p
              variants={itemVariants}
              className="text-base md:text-lg lg:text-xl font-medium tracking-wide text-text-secondary font-sans max-w-lg mx-auto"
            >
              {portfolioData.headline}
            </m.p>
          </div>

          {/* Value Proposition Description */}
          <m.p
            variants={itemVariants}
            className="text-xs md:text-sm text-text-secondary leading-relaxed font-sans max-w-md mx-auto"
          >
            {portfolioData.valueProp}
          </m.p>

          {/* CTA Actions Group */}
          <m.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto pt-2"
          >
            <Button
              variant="primary"
              size="md"
              href="#projects"
              onClick={handleScrollToProjects}
              className="w-full sm:w-auto text-xs tracking-wider uppercase font-semibold py-3 px-6"
            >
              View Projects
            </Button>
            <Button
              variant="secondary"
              size="md"
              href={portfolioData.socials.resume}
              external
              className="w-full sm:w-auto text-xs tracking-wider uppercase font-semibold py-3 px-6"
            >
              Download Resume
            </Button>
          </m.div>

          {/* Social Links Panel */}
          <m.div
            variants={itemVariants}
            className="flex items-center space-x-6 pt-4 text-text-secondary"
          >
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <GitHubIcon size={18} className="stroke-[1.5]" />
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <LinkedInIcon size={18} className="stroke-[1.5]" />
            </a>
            <a
              href={`mailto:${portfolioData.socials.email}`}
              aria-label="Send Email"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <MailIcon size={18} className="stroke-[1.5]" />
            </a>
          </m.div>
        </m.div>
      </Container>

      {/* Subtle, Static Downward Scroll Cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-text-secondary/40 select-none pointer-events-none"
      >
        <span className="text-[9px] tracking-widest uppercase font-mono">Scroll</span>
        <ArrowDown size={11} className="stroke-[1.5]" aria-hidden="true" />
      </div>
    </section>
  )
}

export default Hero
