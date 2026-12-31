import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { usePageMeta } from '@/hooks/usePageMeta'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'
import ProjectCard from '@/components/ProjectCard'

export const ProjectsList: React.FC = () => {
  usePageMeta(
    `Projects | ${portfolioData.name}`,
    `Selected quantitative systems and real-time software projects by ${portfolioData.name}.`
  )

  return (
    <PageWrapper>
      <Container className="py-12 md:py-16 space-y-10">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center text-xs font-mono tracking-wider text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent py-1 group"
          >
            <ArrowLeft
              size={12}
              className="mr-1.5 group-hover:-translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
            Back to Home
          </Link>

          <div className="space-y-1.5">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight font-sans text-text-primary">
              Projects
            </h1>
            <p className="text-text-secondary text-sm font-sans max-w-2xl leading-relaxed">
              Quantitative backtesting tooling and real-time collaborative software.
            </p>
          </div>
        </div>

        <div className="space-y-10 lg:space-y-14">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </PageWrapper>
  )
}

export default ProjectsList
