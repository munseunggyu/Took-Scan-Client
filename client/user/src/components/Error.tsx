'use client'

import error from '@/assets/images/maintenance/404error.svg'
import { Button } from '@tookscan/components'
import Image from 'next/image'
import Link from 'next/link'

interface ErrorProps {
  title?: React.ReactNode
  description?: React.ReactNode
}
export const Error = ({ title, description }: ErrorProps) => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-blue-secondary p-8">
      <div className="flex flex-col justify-center gap-12">
        <div className="flex flex-col items-center">
          <Image src={error} alt="404 Not Found" width={280} height={280} />
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-lg font-bold text-gray-800">{title}</h1>
            <p className="text-md text-gray-500">{description}</p>
          </div>
        </div>
        <Link href={'/'} className="w-full max-w-96">
          <Button size="md" className="w-full">
            홈으로
          </Button>
        </Link>
      </div>
    </div>
  )
}
