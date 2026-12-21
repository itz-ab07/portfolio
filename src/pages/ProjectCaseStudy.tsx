import { useParams, Link } from 'react-router-dom'
import { portfolioData } from '@/constants/portfolioData'
import Layout from '@/layouts/Layout'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'
import {
  BackToProjects,
  ProjectHero,
  QuickInfo,
  ProjectOverview,
  ProjectProblem,
  ProjectSolution,
  ProjectArchitecture,
  ProjectTechDetails,
  ProjectProcess,
  ProjectChallenges,
  ProjectLearnings,
  ProjectFuture,
  ProjectNavigation
} from '@/components/case-study/CaseStudyComponents'

// Clean fallback component if an invalid slug is visited
const ProjectNotFound = () => {
  return (
    <Container className="py-32 flex flex-col items-center justify-center text-center space-y-4 select-none">
      <h2 className="text-lg font-bold tracking-tight text-text-primary font-sans">
        Project Not Found
      </h2>
      <p className="text-xs text-text-secondary font-sans max-w-xs leading-relaxed">
        The project case study you are looking for does not exist or has been removed from the centralized database configuration.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98] text-xs px-4 py-2 mt-2"
      >
        Return to Home
      </Link>
    </Container>
  )
}

export const ProjectCaseStudy = () => {
  const { slug } = useParams<{ slug: string }>()
  
  // Find project matching the URL slug
  const project = portfolioData.projects.find((p) => p.slug === slug)

  return (
    <PageWrapper>
      <Layout>
        {project ? (
          <Container className="py-12 md:py-16 space-y-12 max-w-3xl">
            {/* 1. Back to Projects link */}
            <BackToProjects />

            {/* 2. Project Hero Block */}
            <ProjectHero project={project} />

            {/* 3. Quick Information Block */}
            <QuickInfo project={project} />

            {/* 4. Overview Section */}
            <ProjectOverview project={project} />

            {/* 5. Problem Statement Section */}
            <ProjectProblem project={project} />

            {/* 6. Solution Section */}
            <ProjectSolution project={project} />

            {/* 7. Architecture Section */}
            <ProjectArchitecture />

            {/* 8. Tech Stack tag catalog */}
            <ProjectTechDetails project={project} />

            {/* 9. Development Process Section */}
            <ProjectProcess project={project} />

            {/* 10. Challenges & Trade-offs Section */}
            <ProjectChallenges project={project} />

            {/* 11. Key Learnings Section */}
            <ProjectLearnings project={project} />

            {/* 12. Future Improvements Section */}
            <ProjectFuture project={project} />

            {/* 13. Dynamic prev/next pager navigation */}
            <ProjectNavigation currentSlug={project.slug} />
          </Container>
        ) : (
          <ProjectNotFound />
        )}
      </Layout>
    </PageWrapper>
  )
}

export default ProjectCaseStudy
