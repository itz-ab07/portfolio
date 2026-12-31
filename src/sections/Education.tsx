import { m, useReducedMotion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

export const Education = () => {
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
    <Section id="education" divider>
      <Container>
        <SectionHeading
          title="Education"
          subtitle="Undergraduate engineering foundation in electronics, algorithms, probability, and linear algebra."
        />

        <div className="relative border-l border-border-subtle ml-3 md:ml-4 pl-6 md:pl-8 space-y-8">
          {portfolioData.education.map((edu) => (
            <m.div
              key={`${edu.institution}-${edu.degree}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px' }}
              className="relative"
            >
              <div
                className="absolute -left-[31px] md:-left-[39px] top-2 w-3 h-3 rounded-full bg-background border-2 border-accent"
                aria-hidden="true"
              />

              <Card className="border border-border-subtle bg-card">
                <CardHeader className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-4 p-5 sm:p-6 pb-3">
                  <div className="min-w-0">
                    <CardTitle className="text-base sm:text-lg font-semibold font-sans tracking-tight text-text-primary flex items-start gap-2">
                      <GraduationCap
                        size={18}
                        className="text-accent stroke-[1.5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{edu.institution}</span>
                    </CardTitle>
                    <p className="mt-1.5 text-sm font-medium text-text-primary/90 font-sans">
                      {edu.degree}
                    </p>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2 mt-1.5 text-xs sm:text-sm text-text-secondary font-sans">
                      {edu.location && (
                        <span className="inline-flex items-center">
                          <MapPin size={12} className="mr-1 stroke-[1.5]" aria-hidden="true" />
                          {edu.location}
                        </span>
                      )}
                      {edu.cgpa && (
                        <>
                          {edu.location && (
                            <span className="hidden sm:inline" aria-hidden="true">
                              •
                            </span>
                          )}
                          <span className="font-mono text-xs text-text-primary">
                            CGPA: {edu.cgpa}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="inline-flex items-center self-start text-xs text-text-secondary font-mono bg-surface/60 px-2.5 py-1 rounded border border-border-subtle whitespace-nowrap shrink-0">
                    <Calendar
                      size={12}
                      className="mr-1.5 stroke-[1.5] text-accent shrink-0"
                      aria-hidden="true"
                    />
                    {edu.expectedGraduation
                      ? `Expected ${edu.expectedGraduation}`
                      : edu.duration}
                  </div>
                </CardHeader>

                {edu.coursework && edu.coursework.length > 0 && (
                  <CardContent className="p-5 sm:p-6 pt-3 border-t border-border-subtle/60 space-y-2.5">
                    <h4 className="text-[11px] uppercase font-semibold tracking-widest text-text-secondary font-mono">
                      Relevant Coursework
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <Badge key={course} variant="outline">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            </m.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default Education
