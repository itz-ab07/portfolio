import { useEffect, useState } from 'react'

/**
 * useActiveSection tracks which section in the DOM is active/visible
 * utilizing the performant IntersectionObserver API.
 */
export function useActiveSection(sectionIds: readonly string[], resetKey?: string) {
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) {
      setActiveSection('')
      return
    }

    const observedIds = elements.map((el) => el.id)
    const elementById = new Map(elements.map((el) => [el.id, el]))

    const resolveActiveSection = (visibleSections: Set<string>) => {
      if (window.scrollY < 80 || visibleSections.has('hero')) {
        setActiveSection('')
        return
      }

      // If scrolled to the very bottom of the document, activate the last observed section
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom) {
        const lastSectionId = [...observedIds].reverse().find((id) => id !== 'hero')
        setActiveSection(lastSectionId ?? '')
        return
      }

      // Pick the intersecting section covering the largest portion of the center band
      const bandTop = window.innerHeight * 0.35
      const bandBottom = window.innerHeight * 0.55

      let bestId = ''
      let bestOverlap = 0

      observedIds.forEach((id) => {
        if (id === 'hero' || !visibleSections.has(id)) return
        const el = elementById.get(id)
        if (!el) return
        const rect = el.getBoundingClientRect()
        const overlap = Math.max(
          0,
          Math.min(rect.bottom, bandBottom) - Math.max(rect.top, bandTop)
        )
        if (overlap >= bestOverlap && overlap > 0) {
          bestOverlap = overlap
          bestId = id
        }
      })

      if (bestId) {
        setActiveSection(bestId)
      } else if (visibleSections.size === 0) {
        setActiveSection('')
      }
    }

    const visibleSections = new Set<string>()

    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection('')
        return
      }
      resolveActiveSection(visibleSections)
    }

    handleScroll()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id)
          } else {
            visibleSections.delete(entry.target.id)
          }
        })

        resolveActiveSection(visibleSections)
      },
      {
        root: null,
        // Triggers active change when the section occupies the center band of the screen
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds, resetKey])

  return activeSection
}

export default useActiveSection
