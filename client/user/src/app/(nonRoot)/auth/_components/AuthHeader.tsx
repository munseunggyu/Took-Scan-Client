'use client'

import { Icon } from '@tookscan/components'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export const AuthHeader = () => {
  const router = useRouter()
  const pathname = usePathname()

  const isJoinPage = pathname.includes('join')
  const isLoginPage = pathname.includes('login')
  const isIdFindPage = pathname.includes('id/find')

  const step = useSearchParams().get('step')

  const getTitleContent = () => {
    if (isLoginPage) {
      return {
        firstLine: '툭스캔과 함께',
        secondLine: '편리한 생활을 시작해요',
      }
    }

    if (isIdFindPage) {
      return step === 'foundId'
        ? {
            firstLine: '아이디를 찾았어요!',
            secondLine: '이제 툭스캔을 시작해봐요',
          }
        : {
            firstLine: '아이디를 찾기 위해',
            secondLine: '정보를 입력해 주세요',
          }
    }

    switch (step) {
      case 'foundPassword':
        return {
          firstLine: '보안을 위해서',
          secondLine: '새 비밀번호를 설정해 주세요',
        }
      case 'foundedLoginPassword':
        return {
          firstLine: '비밀번호 설정을 완료했어요!',
          secondLine: '이제 툭스캔을 시작해봐요',
        }
      default:
        return {
          firstLine: '비밀번호를 찾기 위해',
          secondLine: '정보를 입력해 주세요',
        }
    }
  }

  const { firstLine, secondLine } = getTitleContent()
  const title = (
    <span>
      {firstLine}
      <br />
      {secondLine}
    </span>
  )

  const handleBack = () => {
    if (isLoginPage) {
      router.back()
      return
    }
    router.push('/auth/login')
  }

  if (isJoinPage) return null

  return (
    <div className="btn1 mb-8 w-full space-y-2.5 px-6 pb-4 pt-8">
      <button
        className="text-blue-primary btn2 flex items-center gap-1"
        onClick={handleBack}
      >
        <Icon id="arrow" width={14} height={14} className="rotate-90" />
        이전
      </button>
      <h1 className="title2">{title}</h1>
    </div>
  )
}
