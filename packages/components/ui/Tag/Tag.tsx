import clsx from 'clsx'
import React from 'react'

interface TagProps {
  type?: 'default' | 'scanStatus' | 'orderPaymentStatus'
  size?: 'sm' | 'md'
  variant?: 'primary' | 'secondary'
  className?: string
  children?: React.ReactNode
}

const Type = {
  default: ({ children, size, variant, className }: TagProps) => (
    <div
      className={clsx(
        className,
        'flex max-w-max items-center justify-center gap-2 whitespace-nowrap',
        variant === 'primary'
          ? 'bg-blue-primary text-white'
          : 'bg-blue-secondary text-blue-primary',
        size === 'sm'
          ? 'rounded-[0.25rem] px-2 py-1 text-xs'
          : 'rounded-full px-4 py-1.5 text-sm',
      )}
    >
      {children}
    </div>
  ),

  scanStatus: ({ children, size, variant }: TagProps) => (
    <div
      className={clsx(
        'rounded bg-blue-100 px-3 py-1',
        size === 'sm' ? 'text-xs' : 'text-base',
        variant === 'primary' ? 'font-bold text-blue-700' : 'text-blue-500',
      )}
    >
      {children}
    </div>
  ),
  orderPaymentStatus: ({ children, size, variant }: TagProps) => (
    <div
      className={clsx(
        'rounded bg-green-100 px-3 py-1',
        size === 'sm' ? 'text-xs' : 'text-base',
        variant === 'primary' ? 'font-bold text-green-700' : 'text-green-500',
      )}
    >
      {children}
    </div>
  ),
}

export const Tag = ({
  type = 'default',
  size = 'md',
  variant = 'primary',
  className = '',
  children,
}: TagProps) => {
  const TagComponent = Type[type as keyof typeof Type]

  return (
    <TagComponent
      size={size}
      variant={variant}
      type={type}
      className={className}
    >
      {children}
    </TagComponent>
  )
}
