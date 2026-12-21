export interface Project {
  title: string
  slug: string
  category: string // e.g. "Systems", "Developer Tooling"
  summary: string
  description: string
  tech: string[]
  highlights: string[]
  links: {
    github?: string
    demo?: string
  }
  status?: string
  meta?: {
    role?: string
    duration?: string
    teamSize?: string
  }
  overview?: string
  problemStatement?: string
  solution?: string
  process?: string[]
  challenges?: {
    title: string
    description: string
  }[]
  learnings?: string[]
  futureImprovements?: string[]
}

export interface Experience {
  organization: string
  role: string
  employmentType?: string
  duration: string
  location?: string
  summary: string
  highlights: string[]
  tech: string[]
  link?: string
}

export interface Achievement {
  title: string
  description: string
  metrics?: {
    label: string
    value: string
  }[]
  link?: string
}

export interface ToolboxCategory {
  category: string
  items: string[]
}

export interface SocialLinks {
  email: string
  github: string
  linkedin: string
  resume: string
}

export interface PortfolioData {
  name: string
  headline: string
  valueProp: string
  statusBadge: {
    label: string
    active: boolean
  }
  socials: SocialLinks
  experiences: Experience[]
  projects: Project[]
  achievements: Achievement[]
  toolbox: ToolboxCategory[]
}
