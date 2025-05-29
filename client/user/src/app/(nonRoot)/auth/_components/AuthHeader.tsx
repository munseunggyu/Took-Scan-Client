'use client'

import { Icon } from '@tookscan/components'
import { usePathname, useRouter } from 'next/navigation'

export const AuthHeader = () => {
  const router = useRouter()
  const pathname = usePathname()

  const isJoinPage = pathname.includes('join')
  const isLoginPage = pathname.includes('login')
  const isIdFindPage = pathname.includes('id/find')
  const isPasswordFindPage = pathname.includes('password/find')

  const title = isIdFindPage
    ? '아이디 찾기'
    : isPasswordFindPage
      ? '비밀번호 찾기'
      : '툭스캔과 함께'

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
      <h1 className="title2">
        툭스캔과 함께
        <br />
        편리한 생활을 시작해요
      </h1>
    </div>
  )
}
