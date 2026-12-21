import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  external?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps & React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, variant = 'primary', size = 'md', href, external = false, children, ...props }, ref) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
      
      // Visual Variants (High Contrast, Monochromatic, Interaction-led)
      variant === 'primary' && 'bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98]',
      variant === 'secondary' && 'border border-border-subtle bg-transparent text-text-primary hover:bg-surface hover:border-text-secondary active:scale-[0.98]',
      variant === 'ghost' && 'bg-transparent text-text-secondary hover:bg-surface hover:text-text-primary',
      variant === 'link' && 'bg-transparent text-accent hover:text-accent-hover underline-offset-4 hover:underline p-0 h-auto rounded-none',
      
      // Systematic Sizing
      size === 'sm' && 'px-3 py-1.5 text-xs',
      size === 'md' && 'px-4 py-2 text-sm',
      size === 'lg' && 'px-5 py-2.5 text-base',
      
      className
    )

    if (href) {
      return (
        <a
          href={href}
          className={baseClasses}
          ref={ref as any}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...(props as any)}
        >
          {children}
        </a>
      )
    }

    return (
      <button
        ref={ref}
        className={baseClasses}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
