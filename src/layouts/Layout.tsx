import { Suspense, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import RouteFallback from '@/components/RouteFallback'
import RouteErrorBoundary from '@/components/RouteErrorBoundary'

export const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-text-primary">
      {/* Skip to Content Link (first keyboard-focusable element) */}
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        tabIndex={isMenuOpen ? -1 : undefined}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-text-primary focus:text-background focus:text-xs focus:font-mono focus:font-semibold focus:uppercase focus:tracking-wider focus:shadow-lg focus:outline-2 focus:outline-accent focus:outline-offset-2"
      >
        Skip to content
      </a>

      {/* Header/Navbar */}
      <Navbar isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} />
      
      {/* Page Content Shell */}
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        inert={isMenuOpen || undefined}
        className="flex-grow flex flex-col pt-16 md:pt-20 scroll-mt-16 md:scroll-mt-20 focus:outline-none"
      >
        <RouteErrorBoundary resetKey={pathname}>
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
        </RouteErrorBoundary>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Layout
