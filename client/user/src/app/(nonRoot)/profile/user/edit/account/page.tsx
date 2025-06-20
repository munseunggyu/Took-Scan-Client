'use client'
import { testPW } from '@/api'
import { updatePW } from '@/api/auth'
import { getUserDetail } from '@/api/user'
import { ProgressHeader } from '@/components/Header/ProgressHeader'
import { useQuery } from '@tanstack/react-query'
import { Button, InputField, TitleLabel } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { debounce } from 'lodash'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

const PasswordManagement = () => {
  const router = useRouter()
  const { showToast } = useToast()
  const [isCurrentPasswordVerified, setIsCurrentPasswordVerified] =
    useState(false)

  // 유저 정보 쿼리
  const { data: userDetail } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  // react-hook-form 사용
  const {
    register,
    handleSubmit,
    watch,
    setError,
    setValue,
    formState: { errors },
    clearErrors,
  } = useForm({
    defaultValues: {
      current: '',
      new: '',
      confirm: '',
    },
    mode: 'onChange',
  })

  const current = watch('current')
  const newPw = watch('new')
  const confirm = watch('confirm')

  // 비밀번호 유효성 체크
  const isNewPwValid =
    /[a-zA-Z0-9!@#$%^&*()_\-=+]{8,20}/.test(newPw) &&
    /[a-zA-Z]/.test(newPw) &&
    /[0-9]/.test(newPw) &&
    /[!@#$%^&*()_\-=+]/.test(newPw)

  const isConfirmMatch = newPw === confirm

  // 기존 비밀번호 서버 유효성 체크 (디바운스)
  const debouncedTestPW = useRef(
    debounce(async (value: string) => {
      try {
        const res = await testPW(value)
        if (res?.data?.is_valid) {
          clearErrors('current')
          setIsCurrentPasswordVerified(true)
        } else {
          setError('current', { message: '비밀번호를 다시 확인해주세요' })
          setIsCurrentPasswordVerified(false)
        }
      } catch {
        setError('current', { message: '비밀번호를 다시 확인해주세요' })
        setIsCurrentPasswordVerified(false)
      }
    }, 500)
  )

  useEffect(() => {
    return () => {
      debouncedTestPW.current.cancel()
    }
  }, [])

  // 기존 비밀번호 입력 시 서버 유효성 체크
  useEffect(() => {
    setIsCurrentPasswordVerified(false)
    if (current.length >= 8) {
      debouncedTestPW.current(current)
    } else {
      debouncedTestPW.current.cancel()
      clearErrors('current')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  const onSubmit = async (data: {
    current: string
    new: string
    confirm: string
  }) => {
    try {
      await updatePW(data.current, data.new)
      showToast('비밀번호를 수정했어요', 'success')
      setValue('current', '')
      setValue('new', '')
      setValue('confirm', '')
    } catch (error) {
      setError('current', { message: '비밀번호를 다시 확인해주세요' })
      showToast('비밀번호 변경 중 오류가 발생했습니다.', 'error')
    }
  }

  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  return (
    <div className="flex h-[calc(100vh)] w-full flex-col bg-white">
      <ProgressHeader
        title="계정 정보 수정"
        handlePrevPage={handlePrevPage}
        prgressWidth="0"
      />
      <div className="grow overflow-y-auto">
        <div className="flex flex-col gap-8 px-6 pt-8">
          <div className="flex flex-col gap-1">
            <h1 className="title1">계정 정보 수정</h1>
            <p className="body1 text-text-alternative">
              저장 버튼을 눌러야 수정한 내용이 반영돼요.
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <TitleLabel size="lg" title="아이디" />
              <InputField
                type="text"
                value={userDetail?.serial_id ?? ''}
                readOnly
                className="max-w-full"
              />
            </div>
            <div className="flex flex-col gap-2">
              <TitleLabel size="lg" title="비밀번호" />
              <InputField
                type="password"
                {...register('current', { required: true, minLength: 8 })}
                placeholder="현재 비밀번호 입력"
              />
              {errors.current && (
                <p className="text-error mb-2 text-xs">
                  {errors.current.message || '비밀번호를 다시 확인해주세요'}
                </p>
              )}

              <InputField
                type="password"
                {...register('new', { required: true, minLength: 8 })}
                placeholder="변경할 비밀번호 입력"
                disabled={!isCurrentPasswordVerified}
              />
              <div className="mb-2 flex gap-2 text-sm text-gray-400">
                <span
                  className={
                    /[a-zA-Z0-9!@#$%^&*()_\-=+]{8,20}/.test(newPw)
                      ? 'text-blue-500'
                      : ''
                  }
                >
                  ✓ 8~20자
                </span>
                <span className={/[a-zA-Z]/.test(newPw) ? 'text-blue-500' : ''}>
                  ✓ 영문
                </span>
                <span className={/[0-9]/.test(newPw) ? 'text-blue-500' : ''}>
                  ✓ 숫자
                </span>
                <span
                  className={
                    /[!@#$%^&*()_\-=+]/.test(newPw) ? 'text-blue-500' : ''
                  }
                >
                  ✓ 특수문자
                </span>
              </div>

              <InputField
                type="password"
                {...register('confirm', { required: true, minLength: 8 })}
                placeholder="변경할 비밀번호 확인"
                disabled={!isCurrentPasswordVerified}
              />
              {confirm && !isConfirmMatch && (
                <p className="text-error mb-2 text-xs">
                  비밀번호가 일치하지 않습니다.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <form
        className="flex w-full shrink-0 items-end justify-end py-5"
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
      >
        <div className="flex h-[3.375rem] w-full gap-2 px-6">
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="min-w-0 flex-[1_1_0%] rounded-[0.375rem]"
            onClick={handlePrevPage}
          >
            취소
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="min-w-0 flex-[2_2_0%] rounded-[0.375rem]"
            disabled={
              !isNewPwValid ||
              !isConfirmMatch ||
              !current ||
              !newPw ||
              !confirm ||
              !!errors.current
            }
          >
            저장
          </Button>
        </div>
      </form>
    </div>
  )
}

export default PasswordManagement
