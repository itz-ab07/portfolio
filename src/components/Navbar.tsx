import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '@/constants/portfolioData'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'
import { Container } from '@/layouts/Container'
import { Button } from '@/components/ui/Button'

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Contact', id: 'contact' }
  ]

  // Track active section to highlight the nav links
  const activeSection = useActiveSection(navItems.map(item => item.id))

  // Track scroll depth to add background color and border
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setIsOpen(false)
    
    if (location.pathname === '/') {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200 h-16 md:h-20 flex items-center',
        isScrolled 
          ? 'bg-background/80 backdrop-blur-md border-b border-border-subtle' 
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <Container className="flex items-center justify-between">
        {/* Name Logo */}
        <Link 
          to="/" 
          onClick={() => {
            setIsOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="text-sm font-semibold tracking-wider hover:text-text-secondary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent font-sans select-none"
        >
          {portfolioData.name.toUpperCase()}
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <ul className="flex items-center space-x-8 text-xs font-medium tracking-wider uppercase font-sans">
            {navItems.map((item) => {
              const isActive = activeSection === item.id && location.pathname === '/'
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      'transition-smooth hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent py-2',
                      isActive ? 'text-text-primary' : 'text-text-secondary'
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <Button 
            variant="secondary" 
            size="sm" 
            href={portfolioData.socials.resume}
            external
          >
            Resume
          </Button>
        </nav>

        {/* Mobile Navigation Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle Navigation Menu"
          className="flex md:hidden text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-background/98 backdrop-blur-lg flex flex-col md:hidden"
          >
            <Container className="flex-1 flex flex-col py-10 justify-between">
              <nav className="flex flex-col space-y-6">
                <ul className="flex flex-col space-y-6 text-sm font-medium tracking-widest uppercase font-sans">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id && location.pathname === '/'
                    return (
                      <li key={item.id} className="border-b border-border-subtle/50 pb-4">
                        <a
                          href={`/#${item.id}`}
                          onClick={(e) => handleNavClick(e, item.id)}
                          className={cn(
                            'block py-1 text-base transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent',
                            isActive ? 'text-text-primary' : 'text-text-secondary'
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="flex flex-col space-y-4 pb-10">
                <Button 
                  variant="primary" 
                  size="lg" 
                  href={portfolioData.socials.resume}
                  className="w-full text-sm font-semibold tracking-wider uppercase py-3.5"
                  external
                >
                  Download Resume
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
