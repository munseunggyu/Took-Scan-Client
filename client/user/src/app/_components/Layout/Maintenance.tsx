'use client'

import serverMaintenance from '@/assets/images/maintenance/serverMaintenance.svg'
import { Button } from '@tookscan/components'
import Image from 'next/image'

const Maintenance = () => {
  return (
    <html lang="ko">
      <body className="bg-blue-secondary flex min-h-screen flex-col items-center justify-center gap-12 px-4 text-center">
        <div>
          <Image
            src={serverMaintenance}
            alt="Server Maintenance"
            className="float mx-auto h-52 w-52 lg:h-72 lg:w-72"
          />

          <div className="flex flex-col gap-2">
            <h1 className="text-black-800 h1">
              현재 툭스캔은 점검 중이에요 🛠️
            </h1>
            <p className="text-black-500 body2">
              더 나은 서비스를 위해 PDF들이 잠깐 쉬는 중이에요. <br />
              잠시 후 다시 확인해주세요!
            </p>
          </div>
        </div>

        <Button
          size="md"
          className="w-full max-w-96"
          onClick={() => window.location.reload()}
        >
          새로고침
        </Button>

        <style>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          .float {
            animation: float 2s ease-in-out infinite;
          }
        `}</style>
      </body>
    </html>
  )
}

export default Maintenance
