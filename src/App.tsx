import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home'
import ProjectsList from '@/pages/ProjectsList'
import ProjectCaseStudy from '@/pages/ProjectCaseStudy'
import ScrollToTop from '@/components/ScrollToTop'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsList />} />
        <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
