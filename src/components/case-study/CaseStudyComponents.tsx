import type { Project } from '@/types/portfolio'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { GitHubIcon } from '@/components/ui/Icons'
import { ExternalLink, ArrowLeft, ArrowRight, AlertTriangle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

interface ComponentProps {
  project: Project
}

// 1. Back to Projects Link Helper (preserved from Batch 1)
export const BackToProjects = () => (
  <Link
    to="/#projects"
    className="inline-flex items-center text-xs font-mono tracking-wider text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent py-2 group"
  >
    <ArrowLeft
      size={12}
      className="mr-1.5 group-hover:-translate-x-0.5 transition-transform"
      aria-hidden="true"
    />
    Back to Projects
  </Link>
)

// 2. Project Hero Header
export const ProjectHero = ({ project }: ComponentProps) => {
  return (
    <div className="space-y-4 pb-8 border-b border-border-subtle">
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant="accent"
          className="bg-accent/10 border-accent/20 text-accent font-mono uppercase tracking-wider text-[11px]"
        >
          {project.category}
        </Badge>
        {project.status && (
          <Badge variant="outline" className="font-mono text-[11px] uppercase tracking-wider">
            {project.status}
          </Badge>
        )}
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary font-sans leading-tight">
        {project.title}
      </h1>
      <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-sans max-w-2xl">
        {project.summary}
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        {project.links.github && (
          <Button
            variant="secondary"
            size="sm"
            href={project.links.github}
            external
            className="text-xs"
          >
            <GitHubIcon size={13} className="mr-1.5" aria-hidden="true" />
            Repository
          </Button>
        )}
        {project.links.demo && (
          <Button
            variant="ghost"
            size="sm"
            href={project.links.demo}
            external
            className="text-xs text-accent hover:text-accent-hover"
          >
            <ExternalLink size={13} className="mr-1.5 stroke-[1.5]" aria-hidden="true" />
            Live Demo
          </Button>
        )}
      </div>
    </div>
  )
}

// 2b. Project Screenshot Gallery
export const ProjectGallery = ({ project }: ComponentProps) => {
  const images = project.gallery ?? []
  if (images.length === 0) return null

  return (
    <CaseStudySection title="Screenshots">
      <div
        className={
          images.length === 1
            ? 'grid grid-cols-1 gap-4'
            : 'grid grid-cols-1 md:grid-cols-2 gap-4'
        }
      >
        {images.map((item, idx) => (
          <figure
            key={item.src}
            className={
              images.length >= 3 && idx === 0
                ? 'md:col-span-2 overflow-hidden rounded-lg border border-border-subtle bg-card flex flex-col'
                : 'overflow-hidden rounded-lg border border-border-subtle bg-card flex flex-col'
            }
          >
            <div className="overflow-hidden bg-surface border-b border-border-subtle">
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs text-text-secondary font-sans leading-relaxed">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </CaseStudySection>
  )
}

// 3. Quick Information Metadata Grid (only renders populated fields)
export const QuickInfo = ({ project }: ComponentProps) => {
  const items = [
    { label: 'Role', value: project.meta?.role },
    { label: 'Duration', value: project.meta?.duration },
    { label: 'Team Size', value: project.meta?.teamSize },
    { label: 'Status', value: project.status },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value))

  if (items.length === 0) return null

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-b border-border-subtle text-sm">
      {items.map((item) => (
        <div key={item.label} className="space-y-1">
          <span className="text-text-secondary uppercase font-mono tracking-wider text-[11px]">
            {item.label}
          </span>
          <p className="font-medium text-text-primary font-sans">{item.value}</p>
        </div>
      ))}
    </div>
  )
}

// Shared section shell
const CaseStudySection = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <div className="space-y-3">
    <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
      {title}
    </h2>
    {children}
  </div>
)

// 4. Key Capabilities / Highlights
export const ProjectHighlights = ({ project }: ComponentProps) => {
  if (!project.highlights.length) return null

  return (
    <CaseStudySection title="Key Capabilities">
      <ul className="list-disc pl-5 space-y-2 text-sm text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.highlights.map((item) => (
          <li key={item} className="marker:text-accent/70">
            {item}
          </li>
        ))}
      </ul>
    </CaseStudySection>
  )
}

// 5. Project Overview Section
export const ProjectOverview = ({ project }: ComponentProps) => {
  if (!project.overview) return null

  return (
    <CaseStudySection title="Overview">
      <p className="text-sm text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.overview}
      </p>
    </CaseStudySection>
  )
}

// 6. Problem Statement Section
export const ProjectProblem = ({ project }: ComponentProps) => {
  if (!project.problemStatement) return null

  return (
    <CaseStudySection title="Problem Statement">
      <p className="text-sm text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.problemStatement}
      </p>
    </CaseStudySection>
  )
}

// 7. Solution Section
export const ProjectSolution = ({ project }: ComponentProps) => {
  if (!project.solution) return null

  return (
    <CaseStudySection title="Approach">
      <p className="text-sm text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.solution}
      </p>
    </CaseStudySection>
  )
}

// 8. Tech Stack Tag Details
export const ProjectTechDetails = ({ project }: ComponentProps) => {
  if (!project.tech.length) return null

  return (
    <CaseStudySection title="Technologies Used">
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <Badge key={t} variant="outline" className="text-xs px-2.5 py-1">
            {t}
          </Badge>
        ))}
      </div>
    </CaseStudySection>
  )
}

// 9. Development Process Steps
export const ProjectProcess = ({ project }: ComponentProps) => {
  const steps = project.process ?? []
  if (steps.length === 0) return null

  return (
    <CaseStudySection title="Development Process">
      <div className="relative border-l border-border-subtle ml-2 pl-5 space-y-4 text-sm font-sans text-text-secondary">
        {steps.map((step) => (
          <div key={step} className="relative">
            <div
              className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-background border border-accent"
              aria-hidden="true"
            />
            <p className="leading-relaxed">{step}</p>
          </div>
        ))}
      </div>
    </CaseStudySection>
  )
}

// 10. Challenges & Trade-offs Section
export const ProjectChallenges = ({ project }: ComponentProps) => {
  const challenges = project.challenges ?? []
  if (challenges.length === 0) return null

  return (
    <CaseStudySection title="Challenges & Key Trade-offs">
      <div
        className={
          challenges.length === 1
            ? 'grid grid-cols-1 gap-4'
            : 'grid grid-cols-1 md:grid-cols-2 gap-4'
        }
      >
        {challenges.map((item) => (
          <Card key={item.title} className="border border-border-subtle bg-card/60">
            <CardHeader className="flex flex-row items-center space-x-2.5 p-4 pb-2">
              <AlertTriangle
                size={14}
                className="text-accent stroke-[1.5] shrink-0"
                aria-hidden="true"
              />
              <CardTitle className="text-sm font-semibold font-sans tracking-tight text-text-primary">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm font-sans text-text-secondary leading-relaxed">
              {item.description}
            </CardContent>
          </Card>
        ))}
      </div>
    </CaseStudySection>
  )
}

// 11. Key Learnings List
export const ProjectLearnings = ({ project }: ComponentProps) => {
  const learnings = project.learnings ?? []
  if (learnings.length === 0) return null

  return (
    <CaseStudySection title="Key Learnings">
      <ul className="list-disc pl-5 space-y-2 text-sm font-sans text-text-secondary leading-relaxed">
        {learnings.map((item) => (
          <li key={item} className="marker:text-accent/70">
            {item}
          </li>
        ))}
      </ul>
    </CaseStudySection>
  )
}

// 12. Future Improvements List
export const ProjectFuture = ({ project }: ComponentProps) => {
  const improvements = project.futureImprovements ?? []
  if (improvements.length === 0) return null

  return (
    <CaseStudySection title="Future Improvements">
      <ul className="list-disc pl-5 space-y-2 text-sm font-sans text-text-secondary leading-relaxed">
        {improvements.map((item) => (
          <li key={item} className="marker:text-accent/70">
            {item}
          </li>
        ))}
      </ul>
    </CaseStudySection>
  )
}

// 13. Dynamic Project Navigation (3-column grid keeps Home centered)
interface NavigationProps {
  prevProject?: Project | null
  nextProject?: Project | null
}

export const ProjectNavigation = ({ prevProject, nextProject }: NavigationProps) => {
  return (
    <nav
      aria-label="Project navigation"
      className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 border-t border-border-subtle pt-6 mt-12"
    >
      <div className="min-w-0">
        {prevProject && (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="inline-flex flex-col text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent max-w-full"
          >
            <span className="text-text-secondary font-mono text-[11px] uppercase tracking-wider flex items-center">
              <ArrowLeft
                size={11}
                className="mr-1 group-hover:-translate-x-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
              Previous
            </span>
            <span className="text-sm font-medium text-text-primary group-hover:text-accent transition-smooth mt-1 truncate">
              {prevProject.title}
            </span>
          </Link>
        )}
      </div>

      <div className="flex sm:justify-center">
        <Link
          to="/projects"
          className="text-[11px] uppercase font-mono tracking-widest text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent py-2 px-3 border border-border-subtle rounded hover:bg-surface/50 whitespace-nowrap"
        >
          All Projects
        </Link>
      </div>

      <div className="min-w-0 flex sm:justify-end">
        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex flex-col sm:items-end sm:text-right group focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent max-w-full"
          >
            <span className="text-text-secondary font-mono text-[11px] uppercase tracking-wider flex items-center sm:justify-end">
              Next
              <ArrowRight
                size={11}
                className="ml-1 group-hover:translate-x-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm font-medium text-text-primary group-hover:text-accent transition-smooth mt-1 truncate">
              {nextProject.title}
            </span>
          </Link>
        )}
      </div>
    </nav>
  )
}
