import { motion, useReducedMotion } from 'framer-motion'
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
      y: shouldReduceMotion ? 0 : 16 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: easeCurve
      }
    }
  }

  // Ensure exactly three projects are displayed on the curated homepage
  const featuredProjects = portfolioData.projects.slice(0, 3)

  return (
    <Section id="projects" divider>
      <Container>
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Curated codebase systems, static analysis parsers, and network infrastructure tools."
        />
        
        {/* Spacious, single-column vertical layout */}
        <div className="space-y-16 lg:space-y-24">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default Projects
