import { m, useReducedMotion } from 'framer-motion'
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

export const Experience = () => {
  const shouldReduceMotion = useReducedMotion()

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const cardVariants = {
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
    <Section id="experience" divider>
      <Container>
        <SectionHeading
          title="Experience"
          subtitle="Quantitative research experience in alpha signal design, backtesting, and validation."
        />

        {/* Timeline container with subtle left border line */}
        <div className="relative border-l border-border-subtle ml-3 md:ml-4 pl-6 md:pl-8 space-y-12">
          {portfolioData.experiences.map((exp) => (
            <m.div
              key={`${exp.organization}-${exp.role}-${exp.duration}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px' }}
              className="relative"
            >
              {/* Circular node dot aligned to the rail */}
              <div
                className="absolute -left-[31px] md:-left-[39px] top-2 w-3 h-3 rounded-full bg-background border-2 border-accent"
                aria-hidden="true"
              />

              <Card className="border border-border-subtle bg-card hover:border-border-subtle/80 transition-smooth">
                <CardHeader className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-4 p-5 sm:p-6 pb-3">
                  <div className="min-w-0">
                    <CardTitle className="text-base sm:text-lg font-semibold font-sans tracking-tight text-text-primary">
                      {exp.role}
                    </CardTitle>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2 mt-1 text-xs sm:text-sm text-text-secondary font-sans">
                      <span className="font-semibold text-text-primary">
                        {exp.link ? (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center hover:text-accent transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            {exp.organization}
                            <ArrowUpRight
                              size={12}
                              className="ml-0.5 opacity-60 stroke-[1.5]"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          exp.organization
                        )}
                      </span>
                      {exp.location && (
                        <>
                          <span className="hidden sm:inline text-text-secondary" aria-hidden="true">
                            •
                          </span>
                          <span className="inline-flex items-center">
                            <MapPin size={12} className="mr-1 stroke-[1.5]" aria-hidden="true" />
                            {exp.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Duration pill */}
                  <div className="inline-flex items-center self-start text-xs text-text-secondary font-mono bg-surface/60 px-2.5 py-1 rounded border border-border-subtle whitespace-nowrap shrink-0">
                    <Calendar
                      size={12}
                      className="mr-1.5 stroke-[1.5] text-accent shrink-0"
                      aria-hidden="true"
                    />
                    {exp.duration}
                  </div>
                </CardHeader>

                <CardContent className="p-5 sm:p-6 pt-0 space-y-4">
                  <p className="text-sm text-text-secondary leading-relaxed font-sans border-b border-border-subtle/60 pb-4">
                    {exp.summary}
                  </p>

                  <div className="space-y-2.5">
                    <h4 className="text-[11px] uppercase font-semibold tracking-widest text-text-secondary font-mono">
                      Key Contributions
                    </h4>
                    <ul className="list-disc pl-4 space-y-2 text-sm text-text-secondary leading-relaxed font-sans">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="marker:text-accent/70">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.tech.map((t) => (
                      <Badge key={t} variant="default">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </m.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default Experience
