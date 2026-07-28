import type { PortfolioData } from '@/types/portfolio'

/**
 * CENTRAL PORTFOLIO DATA CONFIGURATION (GENERIC PLACEHOLDERS)
 * 
 * Replace all placeholder values below with your authentic credentials,
 * real projects, and actual professional experience.
 * 
 * This file is the single source of truth for the entire application.
 */
export const portfolioData: PortfolioData = {
  name: '[YOUR NAME]', // PLACEHOLDER
  headline: '[YOUR HEADLINE]', // PLACEHOLDER: e.g. "Software Engineer focused on Distributed Systems"
  valueProp: '[Describe your engineering focus, what you enjoy building, and your core technical philosophy in 1-2 lines.]', // PLACEHOLDER
  statusBadge: {
    label: '[YOUR CURRENT STATUS]', // PLACEHOLDER: e.g. "Open to roles" or "Building toolchain v2"
    active: true
  },
  socials: {
    email: 'placeholder@domain.com', // PLACEHOLDER
    github: 'https://github.com/placeholder', // PLACEHOLDER
    linkedin: 'https://linkedin.com/in/placeholder', // PLACEHOLDER
    resume: '#placeholder-resume' // PLACEHOLDER
  },
  
  // PLACEHOLDER EXPERIENCES
  experiences: [
    {
      organization: '[COMPANY NAME PLACEHOLDER 1]',
      role: '[ROLE TITLE PLACEHOLDER]',
      employmentType: 'Full-time',
      duration: '[Duration, e.g. May 2026 – Present]',
      location: '[Location, e.g. Remote / San Francisco, CA]',
      summary: '[Brief 2-3 line summary of your core responsibilities and the scale of systems worked on.]',
      highlights: [
        '[Key outcome bullet: Describe a specific system built, optimized, or scaled with measurable metrics if possible.]',
        '[Key infrastructure bullet: Detail your technical contributions, caching patterns, or database compaction improvements.]',
        '[Key developer productivity bullet: Explain CI/CD enhancements, build toolchain migrations, or mentoring contributions.]'
      ],
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      link: '#' // PLACEHOLDER
    },
    {
      organization: '[COMPANY NAME PLACEHOLDER 2]',
      role: '[ROLE TITLE PLACEHOLDER]',
      employmentType: 'Full-time',
      duration: '[Duration, e.g. Jan 2025 – Apr 2026]',
      location: '[Location, e.g. Seattle, WA]',
      summary: '[Brief 2-3 line summary of your core responsibilities and the systems worked on.]',
      highlights: [
        '[Key outcome bullet: Detail a major feature or infrastructure component designed with outcome-based statistics.]',
        '[Key coordination bullet: Describe how you worked with API teams, client libraries, or partition latency resolutions.]'
      ],
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      link: '#' // PLACEHOLDER
    }
  ],
  
  // PLACEHOLDER PROJECTS (Phase 4A/B)
  projects: [
    {
      title: '[PROJECT TITLE PLACEHOLDER 1]',
      slug: 'project-placeholder-1',
      category: '[CATEGORY PLACEHOLDER]', // e.g. "Systems Engineering", "Developer Tooling"
      summary: '[One-sentence summary of the core engineering problem solved by this project.]',
      description: '[A detailed 2-3 line placeholder description of the project, including its architecture, layout constraints, and specific goals. Replace this with your actual project outline.]',
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      highlights: [
        '[Key architectural choice: Explain why this consensus model or network configuration was selected]',
        '[Core engineering solution: Describe how caching latency or compiler parsing graph issues were resolved]',
        '[Key performance metric: Detail your database compaction, throughput scaling, or build time savings]'
      ],
      links: {
        github: 'https://github.com/placeholder', // PLACEHOLDER
        demo: 'https://demo.com/placeholder' // PLACEHOLDER: Omit if not available
      }
    },
    {
      title: '[PROJECT TITLE PLACEHOLDER 2]',
      slug: 'project-placeholder-2',
      category: '[CATEGORY PLACEHOLDER]',
      summary: '[One-sentence summary of the core engineering problem solved by this project.]',
      description: '[A detailed 2-3 line placeholder description of the project, including its architecture, layout constraints, and specific goals. Replace this with your actual project outline.]',
      tech: ['[Tech 1]', '[Tech 2]'],
      highlights: [
        '[Key architectural choice: Detail the database schema or protocol selected]',
        '[Core engineering solution: Explain how real-time communication delays or dependency cycles were solved]'
      ],
      links: {
        github: 'https://github.com/placeholder' // PLACEHOLDER
      }
    },
    {
      title: '[PROJECT TITLE PLACEHOLDER 3]',
      slug: 'project-placeholder-3',
      category: '[CATEGORY PLACEHOLDER]',
      summary: '[One-sentence summary of the core engineering problem solved by this project.]',
      description: '[A detailed 2-3 line placeholder description of the project, including its architecture, layout constraints, and specific goals. Replace this with your actual project outline.]',
      tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
      highlights: [
        '[Key architectural choice: Describe the message broker or state replication protocol selected]',
        '[Core engineering solution: Explain cache invalidation or rate limiting rules implemented]'
      ],
      links: {
        github: 'https://github.com/placeholder' // PLACEHOLDER
      }
    }
  ],
  achievements: [],
  toolbox: []
}

export default portfolioData
