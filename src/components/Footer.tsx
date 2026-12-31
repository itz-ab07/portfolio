import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { portfolioData } from '@/constants/portfolioData'
import { Container } from '@/layouts/Container'
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons'

const FOOTER_LINKS = [
  { label: 'Experience', to: '/#experience' },
  { label: 'Education', to: '/#education' },
  { label: 'Projects', to: '/projects' },
  { label: 'Competitive', to: '/#competitive-programming' },
  { label: 'Achievements', to: '/#achievements' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
] as const

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-background py-10">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <Link
              to="/"
              className="text-sm font-semibold tracking-wider text-text-primary hover:text-text-secondary transition-smooth uppercase font-sans"
            >
              {portfolioData.name}
            </Link>
            <p className="text-xs font-mono text-text-secondary">
              {portfolioData.statusBadge.label}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-wider text-text-secondary">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-6 border-t border-border-subtle/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-text-secondary font-sans">
            © {year} {portfolioData.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-text-secondary">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <GitHubIcon size={16} aria-hidden="true" />
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <LinkedInIcon size={16} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${portfolioData.socials.email}`}
              aria-label="Send Email"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <MailIcon size={16} aria-hidden="true" />
            </a>
            <a
              href={portfolioData.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume"
              className="hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
            >
              <FileText size={16} className="stroke-[1.5]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
