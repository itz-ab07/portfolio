import { m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'

export const CompetitiveProgramming = () => {
  const shouldReduceMotion = useReducedMotion()

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: shouldReduceMotion ? 0 : i * 0.05,
        ease: easeCurve,
      },
    }),
  }

  return (
    <Section id="competitive-programming" divider>
      <Container>
        <SectionHeading
          title="Competitive Programming"
          subtitle="Algorithmic problem-solving ratings, ranks, and practice milestones across major platforms."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioData.competitiveProfiles.map((profile, idx) => {
            const cardBody = (
              <div className="flex flex-col justify-between h-full p-5 gap-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold tracking-tight text-text-primary font-sans transition-smooth group-hover:text-accent">
                    {profile.platform}
                  </h3>
                  {profile.url && (
                    <ArrowUpRight
                      size={15}
                      className="text-text-secondary shrink-0 transition-smooth group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                    {profile.metricLabel}
                  </span>
                  <div className="font-mono text-3xl font-medium tracking-tight text-text-primary tabular-nums">
                    {profile.metricValue}
                  </div>
                  {profile.detail && (
                    <p className="text-xs font-mono text-accent pt-0.5">
                      {profile.detail}
                    </p>
                  )}
                </div>
              </div>
            )

            const profileAriaLabel = `${profile.platform} — ${profile.metricLabel} ${profile.metricValue}${profile.detail ? `, ${profile.detail}` : ''} (opens in a new tab)`

            return (
              <m.div
                key={profile.platform}
                custom={idx}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '0px' }}
                className="h-full"
              >
                <Card
                  className={
                    profile.url
                      ? 'h-full border border-border-subtle bg-card hover:border-accent/50 transition-smooth'
                      : 'h-full border border-border-subtle bg-card'
                  }
                >
                  {profile.url ? (
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={profileAriaLabel}
                      className="group block h-full rounded-lg hover:bg-surface/60 transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2"
                    >
                      {cardBody}
                    </a>
                  ) : (
                    cardBody
                  )}
                </Card>
              </m.div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}

export default CompetitiveProgramming
