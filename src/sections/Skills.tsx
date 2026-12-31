import { m, useReducedMotion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const Skills = () => {
  const shouldReduceMotion = useReducedMotion()

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const cardVariants = {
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
    <Section id="skills" divider>
      <Container>
        <SectionHeading
          title="Skills"
          subtitle="Core languages, web and real-time technologies, and quantitative data tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {portfolioData.toolbox.map((group, idx) => (
            <m.div
              key={group.category}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px' }}
              className="h-full"
            >
              <Card className="h-full border border-border-subtle bg-card">
                <CardHeader className="p-5 pb-3">
                  <CardTitle className="text-xs font-mono uppercase tracking-widest text-text-secondary font-medium">
                    {group.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="default" className="text-xs px-2.5 py-1">
                        {item}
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

export default Skills
