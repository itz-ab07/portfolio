import { m, useReducedMotion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

export const Achievements = () => {
  const shouldReduceMotion = useReducedMotion()

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const listVariants = {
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

  return (
    <Section id="achievements" divider>
      <Container>
        <SectionHeading
          title="Achievements"
          subtitle="Selected recognitions across quantitative challenges, competitive contests, and academics."
        />

        <m.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          className="divide-y divide-border-subtle border-y border-border-subtle"
        >
          {portfolioData.achievements.map((item) => (
            <li
              key={`${item.title}-${item.year ?? ''}`}
              className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                {item.year && (
                  <span className="font-mono text-xs text-accent tabular-nums shrink-0 sm:w-12">
                    {item.year}
                  </span>
                )}
                <div className="min-w-0 space-y-0.5">
                  <h3 className="text-sm sm:text-base font-semibold text-text-primary font-sans tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary font-sans">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.category && (
                <Badge
                  variant="outline"
                  className="self-start sm:self-center shrink-0 text-[11px]"
                >
                  {item.category}
                </Badge>
              )}
            </li>
          ))}
        </m.ul>
      </Container>
    </Section>
  )
}

export default Achievements
