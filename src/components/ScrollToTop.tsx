import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * ScrollToTop intercepts router navigation and resets the scroll position to the top
 * of the page, ensuring correct user visual flow on transition.
 */
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export default ScrollToTop
