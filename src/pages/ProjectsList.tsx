import React from 'react'
import Layout from '@/layouts/Layout'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'

export const ProjectsList: React.FC = () => {
  return (
    <PageWrapper>
      <Layout>
        <Container className="py-20">
          <div className="flex flex-col space-y-4">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight font-sans">Projects Archive</h1>
            <p className="text-text-secondary text-xs md:text-sm font-sans max-w-md leading-relaxed">
              Exhaustive project catalog. Content will integrate here during projects implementation.
            </p>
          </div>
        </Container>
      </Layout>
    </PageWrapper>
  )
}

export default ProjectsList
