import { forwardRef } from 'react'
import { cn } from '../utils/cn'
import { Button } from './Button'

export const AdminButton = forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, ...props }, ref) => {
  return (
    <Button
      ref={ref}
      className={cn('h-[46px] text-lg leading-6', className)}
      {...props}
    />
  )
})
