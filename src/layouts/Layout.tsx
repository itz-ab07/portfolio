import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '@/components/Navbar'

export const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-text-primary">
      {/* Header/Navbar */}
      <Navbar isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} />
      
      {/* Page Content Shell */}
      <main
        inert={isMenuOpen || undefined}
        className="flex-grow flex flex-col pt-16 md:pt-20"
      >
        <Outlet />
      </main>

      {/* Footer placeholder will integrate here in future phases */}
    </div>
  )
}

export default Layout
