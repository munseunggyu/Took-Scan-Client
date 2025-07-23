interface LoadingProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const Loading = ({ size = 'md', className = '' }: LoadingProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className={`flex items-center justify-center ${className}`}>
        <div
          className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-gray-200 border-t-blue-600`}
        ></div>
      </div>
    </div>
  )
}
