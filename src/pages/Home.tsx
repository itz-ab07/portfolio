import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Layout from '@/layouts/Layout'
import PageWrapper from '@/layouts/PageWrapper'
import Hero from '@/sections/Hero'
import Experience from '@/sections/Experience'
import Projects from '@/sections/Projects'
import Container from '@/layouts/Container'

export const Home = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
        }, 150) // short delay to ensure rendering completes
        return () => clearTimeout(timer)
      }
    }
  }, [location.hash])

  return (
    <PageWrapper>
      <Layout>
        {/* Core Hero Section (Phase 2) */}
        <Hero />
        
        {/* Professional Experience Section (Phase 3) */}
        <Experience />
        
        {/* Featured Projects Section (Phase 4A) */}
        <Projects />
        
        <div id="achievements" className="min-h-[60vh] flex items-center justify-center border-t border-border-subtle">
          <Container className="text-center py-20 text-text-secondary/30 font-mono text-xs">
            [ACHIEVEMENTS SECTION PLACEHOLDER]
          </Container>
        </div>
        
        <div id="contact" className="min-h-[60vh] flex items-center justify-center border-t border-border-subtle">
          <Container className="text-center py-20 text-text-secondary/30 font-mono text-xs">
            [CONTACT SECTION PLACEHOLDER]
          </Container>
        </div>
      </Layout>
    </PageWrapper>
  )
}

export default Home
