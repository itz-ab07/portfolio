import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * ScrollToTop intercepts router navigation and resets the scroll position to the top
 * of the page, ensuring correct user visual flow on transition.
 */
export const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
