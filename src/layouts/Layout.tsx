import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'

interface LayoutProps {
  children: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-text-primary">
      {/* Header/Navbar */}
      <Navbar />
      
      {/* Page Content Shell */}
      <main className="flex-grow flex flex-col pt-16 md:pt-20">
        {children}
      </main>

      {/* Footer placeholder will integrate here in future phases */}
    </div>
  )
}

export default Layout
