import type { PortfolioData } from '@/types/portfolio'

/**
 * Centralized configuration data for the portfolio.
 * Conforming to type constraints. Real content will integrate in Phase 2.
 */
export const portfolioData: PortfolioData = {
  name: '',
  headline: '',
  valueProp: '',
  statusBadge: {
    label: '',
    active: false
  },
  socials: {
    email: '',
    github: '',
    linkedin: '',
    resume: ''
  },
  experiences: [],
  projects: [],
  achievements: [],
  toolbox: []
}

export default portfolioData
