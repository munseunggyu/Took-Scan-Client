'use client'

import { useLoginMutation } from '@/api/auth'
import { Button, Checkbox, InputField } from '@tookscan/components'
import { useAuth, useLastPath } from '@tookscan/hooks'
import { validateId, validatePassword } from '@tookscan/utils'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

interface LoginFormData {
  id: string
  password: string
}

export const LoginForm = ({
  isLoginPage = false,
}: {
  isLoginPage?: boolean
}) => {
  const searchParams = useSearchParams()
  const lastPath = searchParams.get('lastPath')
  const { setLastPath } = useLastPath()
  const { isLogin } = useAuth()

  const [remember_me, setRemember_me] = useState(false)
  const { register, handleSubmit, watch, setValue } = useForm<LoginFormData>({
    defaultValues: {
      id: '',
      password: '',
    },
  })

  const { mutate: loginMutate } = useLoginMutation()

  const linkList = [
    {
      label: '아이디 찾기',
      href: '/auth/id/find',
    },
    {
      label: '비밀번호 찾기',
      href: '/auth/password/reset',
    },
    {
      label: '회원가입',
      href: '/auth/join',
    },
  ]

  const onSubmit = (data: LoginFormData) => {
    loginMutate({
      ...data,
      remember_me: remember_me,
    })
  }

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const filteredId = validateId(value)
    setValue('id', filteredId)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const filteredPassword = validatePassword(value)
    setValue('password', filteredPassword)
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const remember_me = localStorage.getItem('remember_me')
      if (remember_me) {
        setRemember_me(remember_me === 'true')
      }
    }
  }, [])

  useEffect(() => {
    if (lastPath) {
      setLastPath(lastPath)
    }
  }, [lastPath, setLastPath])
  const router = useRouter()

  useEffect(() => {
    if (!isLogin) return
    router.replace(lastPath || '/')
  }, [isLogin])

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col gap-4 px-6 pb-8"
    >
      <h2 className="h2 px-0.5">툭스캔 계정 로그인</h2>
      <div className="space-y-2">
        <InputField
          type="text"
          inputMode="url"
          placeholder="아이디"
          {...register('id', {
            required: true,
            maxLength: 20,
          })}
          maxLength={20}
          onChange={handleIdChange}
          className="max-w-full"
        />
        <InputField
          type="password"
          placeholder="비밀번호"
          {...register('password', { required: true })}
          className="max-w-full"
          onChange={handlePasswordChange}
          maxLength={20}
        />
      </div>
      <div className="btn1 text-text-alternative flex items-center gap-1.5">
        <Checkbox
          checked={remember_me}
          onChange={() => {
            const newRemember_me = !remember_me
            setRemember_me(newRemember_me)
            localStorage.setItem('remember_me', newRemember_me.toString())
          }}
        />
        로그인 유지
      </div>

      {/* 로그인 버튼 */}
      <Button
        type="submit"
        className="w-full"
        variant="primary"
        size="md"
        disabled={!watch('id') || !watch('password')}
      >
        로그인
      </Button>
      {isLoginPage && (
        <div className="flex justify-around">
          {linkList.map((link, index) => (
            <Fragment key={link.label}>
              <Link className={'flex items-center gap-1'} href={link.href}>
                <span className="btn2 text-text-alternative">{link.label}</span>
              </Link>
              {index !== linkList.length - 1 && (
                <div className="bg-blue-disable h-[16px] w-[1px]" />
              )}
            </Fragment>
          ))}
        </div>
      )}
    </form>
  )
}
