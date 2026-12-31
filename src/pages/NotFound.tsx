import { Link } from 'react-router-dom'
import { portfolioData } from '@/constants/portfolioData'
import { usePageMeta } from '@/hooks/usePageMeta'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'

export const NotFound = () => {
  usePageMeta(
    `Page Not Found | ${portfolioData.name}`,
    `The page you requested does not exist on ${portfolioData.name}'s portfolio.`,
    { type: 'website', robots: 'noindex, follow' }
  )

  return (
    <PageWrapper>
      <Container className="flex-grow py-32 flex flex-col items-center justify-center text-center space-y-4">
        <span className="font-mono text-xs tracking-widest text-accent uppercase">
          404
        </span>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-text-primary font-sans">
          Page Not Found
        </h1>
        <p className="text-xs md:text-sm text-text-secondary font-sans max-w-sm leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98] text-xs px-4 py-2 mt-2"
        >
          Return to Home
        </Link>
      </Container>
    </PageWrapper>
  )
}

export default NotFound
