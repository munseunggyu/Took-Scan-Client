'use client'

import { useLoginMutation } from '@/api/auth'
import { Button, CheckButton, Icon, InputField } from '@tookscan/components'
import { validateId, validatePassword } from '@tookscan/utils'
import Link from 'next/link'
import { Fragment } from 'react'
import { useForm } from 'react-hook-form'

interface LoginFormData {
  id: string
  password: string
  isAutoLogin: boolean
}

export const LoginForm = ({
  isLoginPage = false,
}: {
  isLoginPage?: boolean
}) => {
  const { register, handleSubmit, watch, setValue } = useForm<LoginFormData>({
    defaultValues: {
      id: '',
      password: '',
      isAutoLogin: false,
    },
  })

  const { mutate: loginMutate } = useLoginMutation()
  const isAutoLogin = watch('isAutoLogin')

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
    loginMutate(data)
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

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col gap-4 px-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="h3">툭스캔 계정 로그인</h3>
        <button
          type="button"
          className="btn2 text-text-alternative flex items-center gap-2"
          onClick={() => setValue('isAutoLogin', !isAutoLogin)}
        >
          <CheckButton size="sm" isChecked={isAutoLogin} />
          로그인 유지
        </button>
      </div>
      {/* 아이디, 비밀번호 입력 필드 */}
      <div className="space-y-3">
        <InputField
          type="simple"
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
                <Icon
                  id="arrow"
                  className="text-blue-primary rotate-[-90deg]"
                  width={14}
                  height={14}
                />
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
