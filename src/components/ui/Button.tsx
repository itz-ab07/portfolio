import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  Ref,
} from 'react'
import { cn } from '@/lib/utils'

interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg'
}

export interface NativeButtonProps
  extends BaseButtonProps,
    ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined
  external?: never
  ref?: Ref<HTMLButtonElement>
}

export interface AnchorButtonProps
  extends BaseButtonProps,
    AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  external?: boolean
  disabled?: boolean
  ref?: Ref<HTMLAnchorElement>
}

export type ButtonProps = NativeButtonProps | AnchorButtonProps

function getButtonClasses(
  variant: NonNullable<BaseButtonProps['variant']>,
  size: NonNullable<BaseButtonProps['size']>,
  className?: string,
  anchorDisabled?: boolean
) {
  return cn(
    'inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',

    // Visual Variants (High Contrast, Monochromatic, Interaction-led)
    variant === 'primary' &&
      'bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98]',
    variant === 'secondary' &&
      'border border-border-subtle bg-transparent text-text-primary hover:bg-surface hover:border-text-secondary active:scale-[0.98]',
    variant === 'ghost' &&
      'bg-transparent text-text-secondary hover:bg-surface hover:text-text-primary',
    variant === 'link' &&
      'bg-transparent text-accent hover:text-accent-hover underline-offset-4 hover:underline p-0 h-auto rounded-none',

    // Systematic Sizing
    size === 'sm' && 'px-3 py-1.5 text-xs',
    size === 'md' && 'px-4 py-2 text-sm',
    size === 'lg' && 'px-5 py-2.5 text-base',

    className,
    anchorDisabled && 'pointer-events-none opacity-50'
  )
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant = 'primary',
      size = 'md',
      className,
      children,
      href,
      external = false,
      disabled = false,
      onClick,
      tabIndex,
      target,
      rel,
      ref,
      ...anchorProps
    } = props

    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      onClick?.(e)
    }

    return (
      <a
        {...anchorProps}
        ref={ref}
        href={disabled ? undefined : href}
        target={external ? (target ?? '_blank') : target}
        rel={external ? (rel ?? 'noopener noreferrer') : rel}
        aria-disabled={disabled ? true : anchorProps['aria-disabled']}
        tabIndex={disabled ? -1 : tabIndex}
        onClick={handleClick}
        className={getButtonClasses(variant, size, className, disabled)}
      >
        {children}
      </a>
    )
  }

  const {
    variant = 'primary',
    size = 'md',
    className,
    children,
    href: _href,
    external: _external,
    type = 'button',
    ref,
    ...buttonProps
  } = props

  return (
    <button
      {...buttonProps}
      ref={ref}
      type={type}
      className={getButtonClasses(variant, size, className)}
    >
      {children}
    </button>
  )
}

export default Button
