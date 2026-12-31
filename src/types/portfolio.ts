export interface ProjectGalleryItem {
  src: string
  alt: string
  caption: string
  width?: number
  height?: number
}

export interface Project {
  title: string
  slug: string
  category: string
  summary: string
  description: string
  tech: string[]
  highlights: string[]
  links: {
    github?: string
    demo?: string
  }
  gallery?: ProjectGalleryItem[]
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

export interface Education {
  institution: string
  degree: string
  duration: string
  location?: string
  cgpa?: string
  expectedGraduation?: string
  coursework?: string[]
}

export interface CompetitiveProfile {
  platform: string
  metricLabel: string
  metricValue: string
  detail?: string
  handle?: string
  url?: string
}

export interface Achievement {
  title: string
  description: string
  year?: string
  category?: string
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
  education: Education[]
  projects: Project[]
  competitiveProfiles: CompetitiveProfile[]
  achievements: Achievement[]
  toolbox: ToolboxCategory[]
}
