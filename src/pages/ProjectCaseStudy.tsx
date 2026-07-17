import React from 'react'
import { useParams } from 'react-router-dom'
import Layout from '@/layouts/Layout'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'

export const ProjectCaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()

  return (
    <PageWrapper>
      <Layout>
        <Container className="py-20">
          <div className="flex flex-col space-y-4">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight font-sans">
              Case Study: {slug}
            </h1>
            <p className="text-text-secondary text-xs md:text-sm font-sans max-w-md leading-relaxed">
              Detailed engineering design breakdown and system architecture will load here for project: {slug}.
            </p>
          </div>
        </Container>
      </Layout>
    </PageWrapper>
  )
}

export default ProjectCaseStudy
