import { lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import Layout from '@/layouts/Layout'
import Home from '@/pages/Home'
import ScrollToTop from '@/components/ScrollToTop'

const ProjectsList = lazy(() => import('@/pages/ProjectsList'))
const ProjectCaseStudy = lazy(() => import('@/pages/ProjectCaseStudy'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsList />} />
            <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LazyMotion>
  )
}

export default App
