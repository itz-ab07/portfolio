import { motion, useReducedMotion } from 'framer-motion'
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
      y: shouldReduceMotion ? 0 : 12 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.45,
        ease: easeCurve
      }
    }
  }

  return (
    <Section id="experience" divider>
      <Container>
        <SectionHeading 
          title="Professional Experience" 
          subtitle="A history of engineering roles, core systems ownership, and measurable runtime optimizations."
        />
        
        {/* Timeline container with a very subtle left border line */}
        <div className="relative border-l border-border-subtle ml-3 md:ml-4 pl-6 md:pl-8 space-y-12">
          {portfolioData.experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="relative"
            >
              {/* Minimalist circular node dot aligned to the line */}
              <div 
                className="absolute -left-[31px] md:-left-[39px] top-2 w-3 h-3 rounded-full bg-background border-2 border-accent" 
                aria-hidden="true"
              />

              <Card interactive className="border border-border-subtle bg-card">
                <CardHeader className="flex flex-col md:flex-row md:items-start md:justify-between space-y-2 md:space-y-0 pb-3">
                  <div>
                    <CardTitle className="text-base font-semibold font-sans tracking-wide text-text-primary">
                      {exp.role}
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-text-secondary font-sans">
                      <span className="font-semibold text-text-primary hover:text-accent transition-smooth">
                        {exp.link ? (
                          <a 
                            href={exp.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            {exp.organization}
                            <ArrowUpRight size={11} className="ml-0.5 opacity-60 stroke-[1.5]" />
                          </a>
                        ) : (
                          exp.organization
                        )}
                      </span>
                      {exp.location && (
                        <>
                          <span>•</span>
                          <span className="inline-flex items-center">
                            <MapPin size={11} className="mr-0.5 stroke-[1.5]" />
                            {exp.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {/* Calendar Duration Tag */}
                  <div className="flex items-center text-xs text-text-secondary font-mono bg-surface/50 px-2.5 py-1 rounded border border-border-subtle shrink-0">
                    <Calendar size={11} className="mr-1.5 stroke-[1.5] text-accent" />
                    {exp.duration}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Summary paragraph */}
                  <p className="text-xs text-text-secondary leading-relaxed font-sans border-b border-border-subtle/30 pb-3">
                    {exp.summary}
                  </p>
                  
                  {/* Key metrics and outcome highlights */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-text-secondary font-sans select-none">
                      Key Outcomes
                    </h4>
                    <ul className="list-disc pl-4 space-y-2 text-xs text-text-secondary leading-relaxed font-sans">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx} className="marker:text-accent/60">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology stacks tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.tech.map((t, idx) => (
                      <Badge key={idx} variant="default">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default Experience
