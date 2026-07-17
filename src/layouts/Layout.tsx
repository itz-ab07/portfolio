import React from 'react'

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-text-primary">
      {/* Header/Navbar placeholder will integrate here in future phases */}
      
      {/* Page Content Shell */}
      <main className="flex-grow flex flex-col">
        {children}
      </main>

      {/* Footer placeholder will integrate here in future phases */}
    </div>
  )
}

export default Layout
