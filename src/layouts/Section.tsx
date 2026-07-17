import React from 'react'
import { cn } from '@/lib/utils'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  id?: string
  divider?: boolean
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  id,
  divider = false,
  ...props
}) => {
  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24 lg:py-28', // systematic vertical rhythm
        divider && 'border-b border-border-subtle',
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
}
export default Section
