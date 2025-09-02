'use client'

import { usePathname, useSearchParams } from 'next/navigation'

export const AuthHeader = () => {
  const pathname = usePathname()

  const isJoinPage = pathname.includes('join')
  const isLoginPage = pathname.includes('auth/login')
  const isIdFindPage = pathname.includes('id')
  const isIdFoundPage = pathname.includes('id/found')
  const isPwLoginPage = pathname.includes('password/login')

  const step = useSearchParams().get('step')

  const getTitleContent = () => {
    if (isLoginPage) {
      return {
        firstLine: '툭스캔과 함께',
        secondLine: '비대면 스캔을 시작해요',
      }
    }

    if (isIdFindPage) {
      return isIdFoundPage
        ? {
            firstLine: '아이디를 찾았어요!',
            secondLine: '이제 툭스캔을 시작해봐요',
          }
        : {
            firstLine: '아이디를 찾기 위해',
            secondLine: '정보를 입력해 주세요',
          }
    }

    if (isPwLoginPage) {
      return {
        firstLine: '비밀번호 설정을 완료했어요!',
        secondLine: '이제 툭스캔을 시작해봐요',
      }
    }

    switch (step) {
      case 'foundPassword':
        return {
          firstLine: '보안을 위해서',
          secondLine: '새 비밀번호를 설정해 주세요',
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

  if (isJoinPage) return null

  return (
    <div className="btn1 mb-8 w-full space-y-2.5 px-6 pb-4 pt-8 lg:p-10 lg:pb-0">
      <h1 className="title2">{title}</h1>
    </div>
  )
}
