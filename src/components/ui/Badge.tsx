import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'outline'
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'default',
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center font-mono text-[11px] leading-4 font-normal px-2 py-0.5 rounded select-none',
        // Visual presets
        variant === 'default' && 'bg-surface text-text-secondary border border-border-subtle',
        variant === 'accent' && 'bg-accent/10 text-accent border border-accent/20',
        variant === 'outline' && 'bg-transparent text-text-secondary border border-border-subtle',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
