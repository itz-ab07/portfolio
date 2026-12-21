import type { Project } from '@/types/portfolio'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { GitHubIcon } from '@/components/ui/Icons'
import { ExternalLink, ArrowLeft, ArrowRight, Layers, Terminal, AlertTriangle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { portfolioData } from '@/constants/portfolioData'

interface ComponentProps {
  project: Project
}

// 1. Back to Projects Link Helper
export const BackToProjects = () => (
  <Link
    to="/#projects"
    className="inline-flex items-center text-xs font-mono tracking-wider text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent py-2 group select-none"
  >
    <ArrowLeft size={11} className="mr-1.5 group-hover:-translate-x-0.5 transition-transform" />
    Back to Projects
  </Link>
)

// 2. Project Hero Header
export const ProjectHero = ({ project }: ComponentProps) => {
  return (
    <div className="space-y-4 pb-8 border-b border-border-subtle">
      <div className="flex items-center space-x-3">
        <Badge variant="accent" className="bg-accent/5 border-accent/10 text-accent font-sans uppercase tracking-wider text-[9px]">
          {project.category}
        </Badge>
        {project.status && (
          <Badge variant="outline" className="font-mono text-[9px] uppercase tracking-wider">
            {project.status}
          </Badge>
        )}
      </div>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-primary font-sans leading-tight">
        {project.title}
      </h1>
      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans max-w-2xl">
        {project.summary}
      </p>
      
      <div className="flex flex-wrap items-center gap-3 pt-3">
        {project.links.github && (
          <Button 
            variant="secondary" 
            size="sm" 
            href={project.links.github}
            external
            className="text-xs"
          >
            <GitHubIcon size={12} className="mr-1.5" />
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
            <ExternalLink size={12} className="mr-1.5 stroke-[1.5]" />
            Live Demo
          </Button>
        )}
      </div>
    </div>
  )
}

// 3. Quick Information Metadata Grid
export const QuickInfo = ({ project }: ComponentProps) => {
  const meta = project.meta || {}
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-b border-border-subtle text-xs">
      <div className="space-y-1">
        <span className="text-text-secondary/40 uppercase font-mono tracking-wider text-[9px] select-none">Role</span>
        <p className="font-medium text-text-primary font-sans">{meta.role || '[Role Placeholder]'}</p>
      </div>
      <div className="space-y-1">
        <span className="text-text-secondary/40 uppercase font-mono tracking-wider text-[9px] select-none">Duration</span>
        <p className="font-medium text-text-primary font-sans">{meta.duration || '[Duration Placeholder]'}</p>
      </div>
      <div className="space-y-1">
        <span className="text-text-secondary/40 uppercase font-mono tracking-wider text-[9px] select-none">Team Size</span>
        <p className="font-medium text-text-primary font-sans">{meta.teamSize || '[Team Size Placeholder]'}</p>
      </div>
      <div className="space-y-1">
        <span className="text-text-secondary/40 uppercase font-mono tracking-wider text-[9px] select-none">Status</span>
        <p className="font-medium text-text-primary font-sans">{project.status || '[Status Placeholder]'}</p>
      </div>
    </div>
  )
}

// 4. Project Overview Section
export const ProjectOverview = ({ project }: ComponentProps) => {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Overview
      </h2>
      <p className="text-xs text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.overview || '[This project currently has no overview write-up populated. Add one in config.]'}
      </p>
    </div>
  )
}

// 5. Problem Statement Section
export const ProjectProblem = ({ project }: ComponentProps) => {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Problem Statement
      </h2>
      <p className="text-xs text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.problemStatement || '[This project currently has no problem statement outline populated. Add one in config.]'}
      </p>
    </div>
  )
}

// 6. Solution Section
export const ProjectSolution = ({ project }: ComponentProps) => {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Proposed Solution
      </h2>
      <p className="text-xs text-text-secondary leading-relaxed font-sans max-w-3xl">
        {project.solution || '[This project currently has no proposed solution outline populated. Add one in config.]'}
      </p>
    </div>
  )
}

// 7. Architecture & Media Layout Section
export const ProjectArchitecture = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        System Architecture & Assets
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* SVG/HTML Architecture Diagram Placeholder Area */}
        <div className="relative border border-dashed border-border-subtle bg-surface/10 rounded-md p-6 flex flex-col items-center justify-center min-h-[140px] text-center select-none">
          <span className="absolute top-2 left-2 font-mono text-[8px] tracking-wider text-text-secondary/30 uppercase">
            diagram box
          </span>
          <Layers className="text-accent/30 stroke-[1.5] mb-2" size={20} />
          <p className="text-xs font-mono text-text-secondary">Architecture Diagram Placeholder</p>
        </div>

        {/* Media Block (Screenshots, GIFs, Videos) Placeholder Area */}
        <div className="relative border border-dashed border-border-subtle bg-surface/10 rounded-md p-6 flex flex-col items-center justify-center min-h-[140px] text-center select-none">
          <span className="absolute top-2 left-2 font-mono text-[8px] tracking-wider text-text-secondary/30 uppercase">
            assets box
          </span>
          <Terminal className="text-text-secondary/20 stroke-[1.5] mb-2" size={20} />
          <p className="text-xs font-mono text-text-secondary">Media Placeholder (Screenshots / GIFs / Videos)</p>
        </div>
      </div>
    </div>
  )
}

// 8. Tech Stack Tag Details
export const ProjectTechDetails = ({ project }: ComponentProps) => {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Toolbox & Technologies
      </h2>
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t, idx) => (
          <Badge key={idx} variant="outline" className="text-[10px]">
            {t}
          </Badge>
        ))}
      </div>
    </div>
  )
}

// 9. Development Process Steps
export const ProjectProcess = ({ project }: ComponentProps) => {
  const steps = project.process || []
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Development Process
      </h2>
      {steps.length > 0 ? (
        <div className="relative border-l border-border-subtle ml-2 pl-4 space-y-4 text-xs font-sans text-text-secondary">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-background border border-accent/50" />
              <p className="leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-text-secondary font-sans leading-relaxed">
          [This project currently has no development process steps populated. Add them in config.]
        </p>
      )}
    </div>
  )
}

// 10. Challenges & Trade-offs Section
export const ProjectChallenges = ({ project }: ComponentProps) => {
  const challenges = project.challenges || []
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Challenges & Key Trade-offs
      </h2>
      {challenges.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map((item, idx) => (
            <Card key={idx} className="border border-border-subtle bg-card/40">
              <CardHeader className="flex flex-row items-center space-x-2.5 p-4 pb-2 select-none">
                <AlertTriangle size={14} className="text-accent stroke-[1.5]" />
                <CardTitle className="text-xs font-bold font-sans tracking-wide text-text-primary">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-xs font-sans text-text-secondary leading-relaxed">
                {item.description}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-xs text-text-secondary font-sans leading-relaxed">
          [This project currently has no challenges and trade-offs configured. Add them in config.]
        </p>
      )}
    </div>
  )
}

// 11. Key Learnings List
export const ProjectLearnings = ({ project }: ComponentProps) => {
  const learnings = project.learnings || []
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Key Learnings
      </h2>
      {learnings.length > 0 ? (
        <ul className="list-disc pl-4 space-y-2 text-xs font-sans text-text-secondary leading-relaxed">
          {learnings.map((item, idx) => (
            <li key={idx} className="marker:text-accent/50">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-text-secondary font-sans leading-relaxed">
          [This project currently has no learnings list configured. Add one in config.]
        </p>
      )}
    </div>
  )
}

// 12. Future Improvements List
export const ProjectFuture = ({ project }: ComponentProps) => {
  const improvements = project.futureImprovements || []
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-wider text-text-primary uppercase font-sans">
        Future Improvements
      </h2>
      {improvements.length > 0 ? (
        <ul className="list-disc pl-4 space-y-2 text-xs font-sans text-text-secondary leading-relaxed">
          {improvements.map((item, idx) => (
            <li key={idx} className="marker:text-accent/50">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-text-secondary font-sans leading-relaxed">
          [This project currently has no future improvements configured. Add them in config.]
        </p>
      )}
    </div>
  )
}

// 13. Dynamic Project Navigation
interface NavigationProps {
  currentSlug: string
}

export const ProjectNavigation = ({ currentSlug }: NavigationProps) => {
  const projects = portfolioData.projects
  const currentIndex = projects.findIndex(p => p.slug === currentSlug)

  if (currentIndex === -1) return null

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <div className="flex items-center justify-between border-t border-border-subtle pt-6 mt-12 select-none">
      {prevProject ? (
        <Link
          to={`/projects/${prevProject.slug}`}
          className="flex flex-col text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="text-text-secondary/40 font-mono text-[9px] uppercase tracking-wider flex items-center">
            <ArrowLeft size={10} className="mr-1 group-hover:-translate-x-0.5 transition-transform" />
            Previous
          </span>
          <span className="text-xs font-medium text-text-primary group-hover:text-accent transition-smooth mt-1 max-w-[130px] sm:max-w-none truncate">
            {prevProject.title}
          </span>
        </Link>
      ) : (
        <div className="w-1" />
      )}

      <Link
        to="/"
        className="text-[10px] uppercase font-mono tracking-widest text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent py-2 px-3 border border-border-subtle rounded hover:bg-surface/50"
      >
        Home
      </Link>

      {nextProject ? (
        <Link
          to={`/projects/${nextProject.slug}`}
          className="flex flex-col text-right group focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="text-text-secondary/40 font-mono text-[9px] uppercase tracking-wider flex items-center justify-end">
            Next
            <ArrowRight size={10} className="ml-1 group-hover:translate-x-0.5 transition-transform" />
          </span>
          <span className="text-xs font-medium text-text-primary group-hover:text-accent transition-smooth mt-1 max-w-[130px] sm:max-w-none truncate">
            {nextProject.title}
          </span>
        </Link>
      ) : (
        <div className="w-1" />
      )}
    </div>
  )
}
