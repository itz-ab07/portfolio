import React from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  clean?: boolean
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className,
  clean = false,
  ...props
}) => {
  return (
    <div
      className={cn(
        'w-full mx-auto max-w-5xl', // 1024px maximum width constraint
        !clean && 'px-6 md:px-8',   // systematic padding scale
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
export default Container
