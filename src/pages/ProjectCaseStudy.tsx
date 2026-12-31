import { useParams, Link } from 'react-router-dom'
import { portfolioData } from '@/constants/portfolioData'
import { usePageMeta } from '@/hooks/usePageMeta'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'
import {
  BackToProjects,
  ProjectHero,
  ProjectGallery,
  QuickInfo,
  ProjectOverview,
  ProjectProblem,
  ProjectSolution,
  ProjectHighlights,
  ProjectTechDetails,
  ProjectProcess,
  ProjectChallenges,
  ProjectLearnings,
  ProjectFuture,
  ProjectNavigation,
} from '@/components/case-study/CaseStudyComponents'

const ProjectNotFound = () => {
  return (
    <Container className="flex-grow py-32 flex flex-col items-center justify-center text-center space-y-4">
      <span className="font-mono text-xs tracking-widest text-accent uppercase">
        404
      </span>
      <h1 className="text-2xl font-bold tracking-tight text-text-primary font-sans">
        Project Not Found
      </h1>
      <p className="text-sm text-text-secondary font-sans max-w-sm leading-relaxed">
        The project you are looking for does not exist or may have been renamed.
      </p>
      <Link
        to="/projects"
        className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98] text-xs px-4 py-2 mt-2"
      >
        View All Projects
      </Link>
    </Container>
  )
}

export const ProjectCaseStudy = () => {
  const { slug } = useParams<{ slug: string }>()
  const currentIndex = portfolioData.projects.findIndex((p) => p.slug === slug)
  const project = currentIndex !== -1 ? portfolioData.projects[currentIndex] : null
  const prevProject =
    currentIndex > 0 ? portfolioData.projects[currentIndex - 1] : null
  const nextProject =
    currentIndex !== -1 && currentIndex < portfolioData.projects.length - 1
      ? portfolioData.projects[currentIndex + 1]
      : null

  usePageMeta(
    project
      ? `${project.title} | ${portfolioData.name}`
      : `Project Not Found | ${portfolioData.name}`,
    project
      ? project.summary
      : `The requested project could not be found on ${portfolioData.name}'s portfolio.`,
    project
      ? { type: 'article', path: `/projects/${project.slug}` }
      : { type: 'website', robots: 'noindex, follow' }
  )

  return (
    <PageWrapper>
      {project ? (
        <Container className="py-12 md:py-16 space-y-10 max-w-3xl">
          <article className="space-y-10">
            <BackToProjects />
            <ProjectHero project={project} />
            <ProjectGallery project={project} />
            <QuickInfo project={project} />
            <ProjectOverview project={project} />
            <ProjectHighlights project={project} />
            <ProjectProblem project={project} />
            <ProjectSolution project={project} />
            <ProjectTechDetails project={project} />
            <ProjectProcess project={project} />
            <ProjectChallenges project={project} />
            <ProjectLearnings project={project} />
            <ProjectFuture project={project} />
          </article>

          <ProjectNavigation prevProject={prevProject} nextProject={nextProject} />
        </Container>
      ) : (
        <ProjectNotFound />
      )}
    </PageWrapper>
  )
}

export default ProjectCaseStudy
