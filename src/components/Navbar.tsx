import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolioData'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'
import { Container } from '@/layouts/Container'
import { Button } from '@/components/ui/Button'

const NAV_ITEMS = [
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
] as const

const OBSERVED_SECTION_IDS = ['hero', ...NAV_ITEMS.map((item) => item.id)]

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface NavbarProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export const Navbar = ({ isOpen, onOpenChange }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()

  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const restoreFocusRef = useRef(false)

  // Track active section to highlight the nav links
  const activeSection = useActiveSection(OBSERVED_SECTION_IDS, location.pathname)

  // Track scroll depth to add background color and border
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    onOpenChange(false)
  }, [location.pathname, onOpenChange])

  // Close mobile menu if resized to desktop breakpoint
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        onOpenChange(false)
      }
    }
    mediaQuery.addEventListener('change', handleMediaChange)
    return () => mediaQuery.removeEventListener('change', handleMediaChange)
  }, [onOpenChange])

  // Lock scroll, handle Escape key, and trap/restore focus when mobile menu is open
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = ''
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false
        toggleButtonRef.current?.focus()
      }
      return
    }

    document.body.style.overflow = 'hidden'

    const focusFrame = requestAnimationFrame(() => {
      const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
      firstFocusable?.focus()
    })

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        restoreFocusRef.current = true
        onOpenChange(false)
        return
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const drawerItems = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        )
        const focusable = [
          ...(toggleButtonRef.current ? [toggleButtonRef.current] : []),
          ...drawerItems,
        ]
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (e.shiftKey) {
          if (!active || active === first || !focusable.includes(active)) {
            e.preventDefault()
            last.focus()
          }
        } else if (!active || active === last || !focusable.includes(active)) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onOpenChange])

  const handleToggle = () => {
    if (isOpen) {
      restoreFocusRef.current = true
    }
    onOpenChange(!isOpen)
  }

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    onOpenChange(false)
    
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
            onOpenChange(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="text-sm font-semibold tracking-wider hover:text-text-secondary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent font-sans select-none"
        >
          {portfolioData.name.toUpperCase()}
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center space-x-8">
          <ul className="flex items-center space-x-8 text-xs font-medium tracking-wider uppercase font-sans">
            {NAV_ITEMS.map((item) => {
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
          ref={toggleButtonRef}
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex md:hidden text-text-secondary hover:text-text-primary transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-1"
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </Container>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-background/98 backdrop-blur-lg flex flex-col md:hidden"
          >
            <Container className="flex-1 flex flex-col py-10 justify-between">
              <nav aria-label="Mobile navigation links" className="flex flex-col space-y-6">
                <ul className="flex flex-col space-y-6 text-sm font-medium tracking-widest uppercase font-sans">
                  {NAV_ITEMS.map((item) => {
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
