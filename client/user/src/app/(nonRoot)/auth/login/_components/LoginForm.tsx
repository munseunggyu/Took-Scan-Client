'use client'

import { FormHeader } from '@/app/(nonRoot)/auth/_components'
import { useMutation } from '@tanstack/react-query'
import { login } from '@tookscan/api'
import { Button, ConsentLabel, InputField } from '@tookscan/components'
import { ENV } from '@tookscan/config'
import { useAuth, useLastPath } from '@tookscan/hooks'
import type { ErrorRes, LoginRes } from '@tookscan/types'
import { deleteCookie, devConsole, getCookie, setCookie } from '@tookscan/utils'
import Link from 'next/link'
// import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import SocialLogin from './SocialLogin'

export const LoginForm = () => {
  // const router = useRouter()
  const { lastPath } = useLastPath()
  const [authPreference, setAuthPreference] = useState({
    saveId: false,
    autoLogin: false,
  })

  const [credentials, setCredentials] = useState({
    id: '',
    password: '',
  })

  const { refetchAuth } = useAuth()

  useEffect(() => {
    const serialId = getCookie('serial_id')
    if (serialId) {
      setCredentials((prev) => ({ ...prev, id: serialId }))
      setAuthPreference((prev) => ({ ...prev, saveId: true }))
    }
  }, [])

  const { mutate: loginMutate, error } = useMutation<LoginRes, ErrorRes>({
    mutationFn: () => login(credentials.id, credentials.password),
    onSuccess: (data: LoginRes) => {
      if (data.success && !data.error) {
        if (authPreference.saveId) {
          setCookie('serial_id', credentials.id, 1)
        } else {
          deleteCookie('serial_id')
        }
        refetchAuth()
        window.location.href = lastPath || '/apply'
      }
    },
    onError: (err) => {
      devConsole.log('로그인 실패:', err)
    },
  })

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* 로그인 헤더 */}
      <FormHeader title="로그인" />

      {/* 입력 영역 */}
      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full">
          {/* 아이디 저장 */}
          <div className="flex-1 space-x-1">
            <ConsentLabel
              content="아이디 저장"
              consentStatus={authPreference.saveId}
              size="lg"
              onClick={() =>
                setAuthPreference((prev) => ({
                  ...prev,
                  saveId: !prev.saveId,
                }))
              }
            />
          </div>
        </div>

        {/* 아이디, 비밀번호 입력 필드 */}
        <div className="mt-4 space-y-4">
          <InputField
            type="simple"
            placeholder="아이디"
            value={credentials.id}
            onChange={(e) =>
              setCredentials((prev) => ({ ...prev, id: e.target.value }))
            }
            className="max-w-full"
          />
          <InputField
            type="password"
            placeholder="비밀번호"
            value={credentials.password}
            onChange={(e) =>
              setCredentials((prev) => ({ ...prev, password: e.target.value }))
            }
            className="max-w-full"
          />
          {error?.error && (
            <p className="absolute text-xs text-red-500">
              {error?.error?.message || '로그인에 실패했습니다.'}
            </p>
          )}
        </div>

        {/* 아이디/비밀번호 찾기 링크 */}
        <div className="mt-6 flex w-full justify-end text-xs text-gray-500">
          <Link href="/auth/id/find">아이디 · 비밀번호 찾기</Link>
        </div>
      </div>

      {/* 로그인 버튼 */}
      <Button
        className="w-full"
        variant="primary"
        size="md"
        disabled={!credentials.id || !credentials.password} // TODO: 입력값 유효성 검사를 위해 React Hook Form, Zod, Formik, Yup 등을 사용하여 리팩토링
        onClick={() => loginMutate()}
      >
        로그인
      </Button>

      {/* SNS 로그인 구분선 */}
      <div className="mx-auto flex w-full max-w-[30rem] items-center space-x-4">
        <hr className="h-px flex-grow bg-gray-300" />
        <span className="text-sm text-gray-500">SNS 로그인</span>
        <hr className="h-px flex-grow bg-gray-300" />
      </div>

      {/* SNS 로그인 버튼 컴포넌트 */}
      {ENV.IS_DEV ||
      process.env.NEXT_PUBLIC_APP_URL === 'http://localhost:3000' ||
      process.env.NEXT_PUBLIC_APP_URL === 'https://client.dev.tookscan.com' ? (
        <div className="text-xs text-error">
          개발 환경에서는 쿠키 도메인 문제로 소셜 로그인 기능을 제공하지
          않습니다.
        </div>
      ) : (
        <SocialLogin />
      )}

      {/* 회원가입 안내 영역 */}
      <div className="w-full text-center">
        <div className="text-sm font-semibold">아직 계정이 없으신가요?</div>
        <div className="mt-2 text-xs text-black-600">
          회원가입을 통해 툭스캔의 모든 서비스를 이용할 수 있습니다.
        </div>
        <Link href="/auth/join" className="w-full">
          <Button className="mt-4 w-full" variant="secondary" size="md">
            회원가입
          </Button>
        </Link>
      </div>
    </div>
  )
}
