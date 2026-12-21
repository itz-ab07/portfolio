import React from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  className,
  title,
  subtitle,
  ...props
}) => {
  return (
    <div className={cn('flex flex-col space-y-1 mb-10 md:mb-12', className)} {...props}>
      <h2 className="text-lg md:text-xl font-bold tracking-wider text-text-primary uppercase font-sans">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs md:text-sm text-text-secondary font-sans max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
