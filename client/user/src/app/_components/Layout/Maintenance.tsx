'use client'

import serverMaintenance from '@/assets/images/maintenance/serverMaintenance.svg'
import { Button } from '@tookscan/components'
import Image from 'next/image'

const Maintenance = () => {
  const handleRefresh = () => {
    window.location.reload()
  }

  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col items-center justify-center bg-blue-shadow px-4 text-center">
        <Image
          src={serverMaintenance}
          alt="Server Maintenance"
          width={280}
          height={280}
          className="mb-6"
        />

        <h1 className="text-lg font-bold text-gray-800">
          현재 툭스캔은 점검 중이에요 🛠️
        </h1>
        <p className="text-md mb-4 text-gray-500">
          더 나은 서비스를 위해 PDF들이 잠깐 쉬는 중이에요. <br />
          잠시 후 다시 확인해주세요!
        </p>

        <Button size="lg" className="mt-4 w-full" onClick={handleRefresh}>
          새로고침
        </Button>
      </body>
    </html>
  )
}

export default Maintenance
