import clsx, { ClassValue } from 'clsx'
import type React from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { cloneElement, forwardRef, isValidElement } from 'react'
import { twMerge } from 'tailwind-merge'
import { Icon } from './Icon'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type ButtonSize = 'lg' | 'md' | 'sm'
export type ButtonVariant = 'primary' | 'secondary' | 'transparent' | 'back'
export type IconPosition = 'left' | 'right'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
  className?: string
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: React.ReactElement
  iconPosition?: IconPosition
  isError?: boolean
  isLine?: boolean
}

const getIconSize = (size: ButtonSize) => {
  switch (size) {
    case 'lg':
      return 20
    case 'md':
      return 16
    case 'sm':
      return 14
    default:
      return 20 // lg
  }
}

const getDefaultIcon = (variant: ButtonVariant, size: ButtonSize) => {
  const iconSize = getIconSize(size)

  switch (variant) {
    case 'transparent':
      return <Icon id="chevron-right" width={iconSize} height={iconSize} />
    case 'back':
      return <Icon id="chevron-left" width={iconSize} height={iconSize} />
    default:
      return null
  }
}

const renderIcon = (
  icon: React.ReactElement,
  size: ButtonSize,
  className?: string
) => {
  if (!isValidElement(icon)) return icon

  const iconSize = getIconSize(size)
  const iconElement = icon as React.ReactElement<any>

  return cloneElement(iconElement, {
    ...iconElement.props,
    size: iconSize,
    width: iconSize,
    height: iconSize,
    className: cn('flex-shrink-0', className, iconElement.props.className),
  })
}

const getSizeClasses = (size: ButtonSize, showIcon: boolean) => {
  switch (size) {
    case 'lg':
      return 'h-[60px] px-7'
    case 'md':
      return showIcon ? 'h-[54px] px-[14px]' : 'h-[46px] px-6'
    case 'sm':
      return 'h-[38px] px-3'
    default:
      return 'h-[60px] px-7' // lg
  }
}

const getPrimaryStyles = (isError?: boolean, disabled?: boolean) => {
  if (disabled) return 'cursor-not-allowed bg-blue-disable text-black-300'
  if (isError) return 'bg-error text-white'
  return 'bg-blue-primary active:bg-[#1F45AA] text-white hover:bg-[#416AD7] focus-visible:shadow-[0_0_4px_rgba(38,61,139,0.4)] focus-visible:ring-1 focus-visible:ring-white'
}

const getSecondaryStyles = (isError?: boolean, disabled?: boolean) => {
  if (disabled)
    return 'bg-blue-disable text-black-300 border-black-200 cursor-not-allowed border'
  if (isError) return 'border-error text-error border bg-white'

  return 'text-blue-primary border border-[#5592FC] bg-white hover:bg-[#F2F7FF] hover:text-[#416AD7] focus-visible:border-2 focus-visible:text-[#5592FC] focus-visible:shadow-[0_0_4px_rgba(38,61,139,0.4)] active:border-[#1F45AA] active:bg-[#B5D5FF] active:text-[#1F45AA]'
}

const getTransparentStyles = () => {
  return 'text-blue-primary bg-transparent hover:text-[#1F45AA]'
}

const getBackStyles = (isLine?: boolean) => {
  if (isLine)
    return 'text-text-alternative decoration-text-alternative bg-transparent underline'

  return 'text-blue-primary bg-transparent hover:text-[#1F45AA]'
}

const getVariantStyles = (
  variant: ButtonVariant,
  isError?: boolean,
  isLine?: boolean,
  disabled?: boolean
) => {
  switch (variant) {
    case 'primary':
      return getPrimaryStyles(isError, disabled)
    case 'secondary':
      return getSecondaryStyles(isError, disabled)
    case 'transparent':
      return getTransparentStyles()
    case 'back':
      return getBackStyles(isLine)
    default:
      return getPrimaryStyles(isError, disabled)
  }
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'lg',
      icon,
      iconPosition = variant === 'transparent' ? 'right' : 'left',
      disabled,
      isError,
      isLine,
      ...props
    },
    ref
  ) => {
    const defaultIcon = getDefaultIcon(variant, size)
    const finalIcon = icon || defaultIcon

    const showIcon = !(variant === 'back' && isLine) && !!finalIcon

    return (
      <button
        ref={ref}
        className={cn(
          'btn1 flex items-center justify-center rounded-lg transition-colors',
          'focus-visible:outline-none focus-visible:ring-offset-2',
          getSizeClasses(size, showIcon),
          getVariantStyles(variant, isError, isLine, disabled),
          className
        )}
        disabled={disabled}
        {...props}
      >
        {showIcon &&
          iconPosition === 'left' &&
          renderIcon(finalIcon, size, 'mr-1')}

        {children}

        {showIcon &&
          iconPosition === 'right' &&
          renderIcon(finalIcon, size, 'ml-1')}
      </button>
    )
  }
)

Button.displayName = 'Button'
