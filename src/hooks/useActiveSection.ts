import { useEffect, useState } from 'react'

/**
 * useActiveSection tracks which section in the DOM is active/visible
 * utilizing the performant IntersectionObserver API.
 */
export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const elements = sectionIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    
    if (elements.length === 0) return

    const observerOptions = {
      root: null,
      // Triggers active change when the section occupies the center third of the screen
      rootMargin: '-35% 0px -45% 0px',
      threshold: 0.1
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    elements.forEach(el => observer.observe(el))

    return () => {
      elements.forEach(el => observer.unobserve(el))
    }
  }, [sectionIds])

  return activeSection
}

export default useActiveSection
