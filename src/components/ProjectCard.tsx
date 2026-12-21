import React from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '@/types/portfolio'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { GitHubIcon } from '@/components/ui/Icons'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
}

// Inline SVG diagrams representing systems schemas. Act as clean asset placeholders.
const ProjectPreviewPlaceholder = ({ slug }: { slug: string }) => {
  return (
    <div className="w-full h-48 sm:h-56 lg:h-auto lg:w-[45%] bg-surface/30 flex items-center justify-center p-6 relative overflow-hidden select-none border-b lg:border-b-0 border-border-subtle">
      {/* Clean placeholder marker */}
      <span className="absolute top-3 left-3 font-mono text-[9px] tracking-wider text-text-secondary/40 uppercase">
        Asset Preview Placeholder
      </span>

      {slug === 'distributed-replication-log' && (
        <svg viewBox="0 0 200 120" className="w-40 h-28 text-accent/60 opacity-70" stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="15" y="45" width="40" height="30" rx="3" className="stroke-accent" />
          <text x="35" y="63" fontSize="8" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Leader</text>
          <rect x="145" y="15" width="40" height="30" rx="3" className="stroke-text-secondary/30" />
          <text x="165" y="33" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Follower A</text>
          <rect x="145" y="75" width="40" height="30" rx="3" className="stroke-text-secondary/30" />
          <text x="165" y="93" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Follower B</text>
          <path d="M 55 52 L 145 30" className="stroke-accent/30" strokeDasharray="3 3" />
          <path d="M 55 68 L 145 90" className="stroke-accent/30" strokeDasharray="3 3" />
          <circle cx="100" cy="41" r="2" className="fill-accent/60 stroke-none" />
          <circle cx="100" cy="79" r="2" className="fill-accent/60 stroke-none" />
        </svg>
      )}

      {slug === 'ast-compiler-plugin' && (
        <svg viewBox="0 0 200 120" className="w-40 h-28 text-accent/60 opacity-70" stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="20" r="14" className="stroke-accent" />
          <text x="100" y="23" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Root</text>
          <circle cx="60" cy="65" r="12" className="stroke-text-secondary/30" />
          <text x="60" y="68" fontSize="6" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Node A</text>
          <circle cx="140" cy="65" r="12" className="stroke-text-secondary/30" />
          <text x="140" y="68" fontSize="6" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Node B</text>
          <circle cx="60" cy="102" r="10" className="stroke-text-secondary/30" />
          <text x="60" y="105" fontSize="5" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Leaf</text>
          <path d="M 90 30 L 70 54" className="stroke-accent/30" />
          <path d="M 110 30 L 130 54" className="stroke-accent/30" />
          <path d="M 60 77 L 60 92" className="stroke-accent/30" />
        </svg>
      )}

      {slug === 'gateway-cache-proxy' && (
        <svg viewBox="0 0 200 120" className="w-40 h-28 text-accent/60 opacity-70" stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="15" y="45" width="35" height="30" rx="2" className="stroke-text-secondary/30" />
          <text x="32.5" y="63" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Client</text>
          <rect x="80" y="35" width="40" height="50" rx="3" className="stroke-accent" />
          <text x="100" y="60" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Gateway</text>
          <text x="100" y="70" fontSize="6" textAnchor="middle" fill="accent" stroke="none" className="font-mono">Proxy</text>
          <rect x="150" y="45" width="35" height="30" rx="2" className="stroke-text-secondary/30" />
          <text x="167.5" y="63" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">Cache</text>
          <path d="M 50 60 L 80 60" className="stroke-accent/40" />
          <path d="M 120 60 L 150 60" className="stroke-accent/40" strokeDasharray="2 2" />
        </svg>
      )}
    </div>
  )
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isAlternate = index % 2 !== 0

  return (
    <Card className="border border-border-subtle bg-card overflow-hidden">
      <div 
        className={cn(
          'flex flex-col lg:min-h-[300px]',
          isAlternate ? 'lg:flex-row-reverse' : 'lg:flex-row'
        )}
      >
        {/* Dynamic Schema Preview Panel */}
        <ProjectPreviewPlaceholder slug={project.slug} />

        {/* Dynamic Project Details Panel */}
        <div className="flex-grow p-6 sm:p-8 flex flex-col justify-between space-y-6 lg:w-[55%]">
          <div className="space-y-3">
            {/* Category & Title */}
            <div className="flex items-center justify-between">
              <Badge variant="accent" className="bg-accent/5 border-accent/10 text-accent font-sans uppercase tracking-wider text-[9px]">
                {project.category}
              </Badge>
            </div>
            
            <h3 className="text-lg font-bold tracking-tight text-text-primary font-sans">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-text-secondary leading-relaxed font-sans max-w-xl">
              {project.description}
            </p>
          </div>

          <div className="space-y-4">
            {/* Tech tag list */}
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t, idx) => (
                <Badge key={idx} variant="outline" className="text-[10px]">
                  {t}
                </Badge>
              ))}
            </div>

            {/* Actions Toolbar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Case study path (SPA Link) */}
              <Link 
                to={`/projects/${project.slug}`}
                className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98] text-xs px-4 py-2"
              >
                View Case Study
                <ArrowRight size={12} className="ml-1.5 stroke-[2]" />
              </Link>

              {/* GitHub Link */}
              {project.links.github && (
                <Button 
                  variant="secondary" 
                  size="sm" 
                  href={project.links.github}
                  external
                  className="text-xs py-2"
                >
                  <GitHubIcon size={13} className="mr-1.5" />
                  GitHub
                </Button>
              )}

              {/* Conditional Live Demo */}
              {project.links.demo && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  href={project.links.demo}
                  external
                  className="text-xs text-text-secondary hover:text-text-primary py-2"
                >
                  <ExternalLink size={13} className="mr-1.5 stroke-[1.5]" />
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard
