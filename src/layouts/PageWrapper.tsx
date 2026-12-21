import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface PageWrapperProps {
  children: ReactNode
}

export const PageWrapper = ({ children }: PageWrapperProps) => {
  const shouldReduceMotion = useReducedMotion()

  const easeCurve: [number, number, number, number] = [0.4, 0, 0.2, 1]
  const exitCurve: [number, number, number, number] = [0.4, 0, 1, 1]

  const pageVariants = {
    initial: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 6,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.25,
        ease: easeCurve,
      },
    },
    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -6,
      transition: {
        duration: 0.18,
        ease: exitCurve,
      },
    },
  }


  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      {children}
    </motion.div>
  )
}

export default PageWrapper
