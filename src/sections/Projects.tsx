import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { Section } from '@/layouts/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ProjectCard'

export const Projects = () => {
  const shouldReduceMotion = useReducedMotion()

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: easeCurve,
      },
    },
  }

  return (
    <Section id="projects" divider>
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-12">
          <SectionHeading
            title="Featured Projects"
            subtitle="Quantitative backtesting tooling and real-time collaborative software."
            className="mb-0 md:mb-0"
          />
          <Link
            to="/projects"
            className="inline-flex items-center self-start sm:self-auto text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-text-primary transition-smooth group"
          >
            View Archive
            <ArrowRight
              size={12}
              className="ml-1.5 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="space-y-10 lg:space-y-14">
          {portfolioData.projects.map((project, index) => (
            <m.div
              key={project.slug}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px' }}
            >
              <ProjectCard project={project} index={index} />
            </m.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default Projects
