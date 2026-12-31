import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { portfolioData } from '@/constants/portfolioData'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getScrollBehavior } from '@/lib/utils'
import PageWrapper from '@/layouts/PageWrapper'
import Hero from '@/sections/Hero'
import Experience from '@/sections/Experience'
import Education from '@/sections/Education'
import Projects from '@/sections/Projects'
import CompetitiveProgramming from '@/sections/CompetitiveProgramming'
import Achievements from '@/sections/Achievements'
import Skills from '@/sections/Skills'
import Contact from '@/sections/Contact'

export const Home = () => {
  const location = useLocation()

  usePageMeta(
    `${portfolioData.name} — ${portfolioData.headline}`,
    `${portfolioData.name}, B.Tech Electronics & Communication Engineering undergraduate at IIIT Surat. ${portfolioData.valueProp}`
  )

  useEffect(() => {
    if (!location.hash) return

    const id = location.hash.slice(1)
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: getScrollBehavior() })
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [location.hash, location.key])

  return (
    <PageWrapper>
      <Hero />
      <Experience />
      <Education />
      <Projects />
      <CompetitiveProgramming />
      <Achievements />
      <Skills />
      <Contact />
    </PageWrapper>
  )
}

export default Home
