import React from 'react'
import Layout from '@/layouts/Layout'
import Container from '@/layouts/Container'
import PageWrapper from '@/layouts/PageWrapper'

export const Home: React.FC = () => {
  return (
    <PageWrapper>
      <Layout>
        <Container className="py-20">
          <div className="flex flex-col space-y-4">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight font-sans">Engineering Portfolio</h1>
            <p className="text-text-secondary text-xs md:text-sm font-sans max-w-md leading-relaxed">
              Phase 1 architecture is fully initialized. Core design systems, utility classes, and layout structures have been configured successfully.
            </p>
          </div>
        </Container>
      </Layout>
    </PageWrapper>
  )
}

export default Home
