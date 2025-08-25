/* eslint-disable max-lines */
'use client'
import { testPW } from '@/api'
import { updatePW, updateUserDetail } from '@/api/auth'
import { getUserDetail } from '@/api/user'
import Dropdown from '@/app/_components/Dropdown'
import { useQuery } from '@tanstack/react-query'
import { Button, InputField, Radio, TitleLabel } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { debounce } from 'lodash'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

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
    control,
    formState: { errors },
    clearErrors,
  } = useForm({
    defaultValues: {
      current: '',
      new: '',
      confirm: '',
      gender: '',
      birthYear: '',
    },
    mode: 'onChange',
    values: userDetail
      ? {
          current: '',
          new: '',
          confirm: '',
          gender: userDetail.gender || '',
          birthYear: userDetail.birth || '',
        }
      : undefined,
  })

  // 소셜 로그인 여부 확인
  const isSocialLogin =
    userDetail?.provider && userDetail.provider !== 'DEFAULT'

  const current = watch('current')
  const newPw = watch('new')
  const confirm = watch('confirm')
  const gender = watch('gender')
  const birthYear = watch('birthYear')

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
    gender: 'MALE' | 'FEMALE'
    birthYear: string
  }) => {
    try {
      // 비밀번호 변경
      if (data.current && data.new) {
        await updatePW(data.current, data.new)
        showToast('비밀번호를 수정했어요', 'success')
        setValue('current', '')
        setValue('new', '')
        setValue('confirm', '')
      }

      // 성별과 출생연도 업데이트 (소셜 로그인이 아닌 경우에만, 실제 변경된 경우에만)
      if (userDetail && !isSocialLogin) {
        const currentBirthYear = userDetail.birth
          ? userDetail.birth.split(/[.-]/)[0] || ''
          : ''

        const isGenderChanged = data.gender !== userDetail.gender
        const isBirthChanged = data.birthYear !== currentBirthYear

        if (isGenderChanged || isBirthChanged) {
          const updateData = {
            phone_number: userDetail.phone_number,
            email: userDetail.email,
            address: userDetail.address,
            is_receive_email: userDetail.is_receive_email,
            is_receive_sms: userDetail.is_receive_sms,
            delivery_request: userDetail.delivery_request,
            gender: data.gender,
            birth: data.birthYear,
          }
          await updateUserDetail(updateData)
          showToast('계정 정보를 수정했어요', 'success')
        }
      } else if (userDetail && isSocialLogin) {
        showToast(
          '소셜 로그인 회원은 성별과 출생연도를 수정할 수 없어요',
          'info'
        )
      }

      // 수정 완료 후 내정보 페이지로 이동
      setTimeout(() => {
        router.push('/profile/user')
      }, 1000)
    } catch (error) {
      setError('current', { message: '비밀번호를 다시 확인해주세요' })
      showToast('계정 정보 변경 중 오류가 발생했습니다.', 'error')
    }
  }

  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  return (
    <div className="flex w-full flex-col bg-white">
      <div className="w-full">
        <div className="flex flex-col gap-8 px-6 pt-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-sm">
              <p className="text-gray-400">내정보</p>
              <span className="text-gray-400">&gt;</span>
              <p className="text-blue-primary">계정 정보 수정</p>
            </div>
            <h1 className="title1">계정 정보 수정</h1>
            <p className="body1 text-text-alternative">
              저장 버튼을 눌러야 수정 내용이 적용돼요.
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
                {...register('current', {
                  required: !!(current || newPw || confirm),
                  minLength: current ? 8 : undefined,
                })}
                placeholder="현재 비밀번호 입력"
                disabled={isSocialLogin}
              />
              {errors.current && (
                <p className="text-error mb-2 text-xs">
                  {errors.current.message || '비밀번호를 다시 확인해주세요'}
                </p>
              )}

              <InputField
                type="password"
                {...register('new', {
                  required: !!current,
                  minLength: current ? 8 : undefined,
                })}
                placeholder="변경할 비밀번호 입력"
                disabled={!isCurrentPasswordVerified || isSocialLogin}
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
                {...register('confirm', {
                  required: !!newPw,
                  minLength: newPw ? 8 : undefined,
                })}
                placeholder="변경할 비밀번호 확인"
                disabled={!isCurrentPasswordVerified || isSocialLogin}
              />
              {confirm && !isConfirmMatch && (
                <p className="text-error mb-2 text-xs">
                  비밀번호가 일치하지 않습니다.
                </p>
              )}
            </div>

            {/* 성별 선택 */}
            <div className="flex flex-col gap-2">
              <TitleLabel size="lg" title="성별" />
              <div className="flex gap-4">
                <Controller
                  name="gender"
                  control={control}
                  rules={{ required: !isSocialLogin }}
                  render={({ field }) => (
                    <Radio
                      label="남자"
                      value="MALE"
                      checked={field.value === 'MALE'}
                      onChange={(e) => field.onChange(e.target.value)}
                      disabled={isSocialLogin}
                    />
                  )}
                />
                <Controller
                  name="gender"
                  control={control}
                  rules={{ required: !isSocialLogin }}
                  render={({ field }) => (
                    <Radio
                      label="여자"
                      value="FEMALE"
                      checked={field.value === 'FEMALE'}
                      onChange={(e) => field.onChange(e.target.value)}
                      disabled={isSocialLogin}
                    />
                  )}
                />
              </div>
            </div>

            {/* 출생연도 선택 */}
            <div className="flex flex-col gap-2">
              <TitleLabel size="lg" title="출생연도" />
              <div className="flex gap-2">
                <Controller
                  name="birthYear"
                  control={control}
                  rules={{ required: !isSocialLogin }}
                  render={({ field }) => {
                    const currentYear = new Date().getFullYear()
                    const startYear = 1900
                    const yearRange = currentYear - startYear + 1
                    return (
                      <Dropdown
                        options={Array.from({ length: yearRange }, (_, i) => ({
                          label: `${currentYear - i}년`,
                          value: `${currentYear - i}`,
                        }))}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="년"
                        disabled={isSocialLogin}
                      />
                    )
                  }}
                />
              </div>
            </div>
          </div>
          <div className="flex gap-2 pb-8 lg:justify-center">
            <Button
              type="button"
              variant="secondary"
              size="md"
              className="min-w-0 flex-[1_1_0%] rounded-[0.375rem] lg:w-[12.5rem] lg:flex-none"
              onClick={handlePrevPage}
            >
              취소
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              className="min-w-0 flex-[2_2_0%] rounded-[0.375rem] lg:w-[12.5rem] lg:flex-none"
              onClick={handleSubmit(onSubmit)}
              disabled={
                // 비밀번호 변경 시 조건 (비밀번호 필드 중 하나라도 입력된 경우)
                ((current || newPw || confirm) &&
                  (!isNewPwValid ||
                    !isConfirmMatch ||
                    !current ||
                    !newPw ||
                    !confirm ||
                    !!errors.current)) ||
                // 성별과 출생연도 수정 시 조건 (소셜 로그인이 아닌 경우, 실제 변경사항이 있는 경우에만)
                (!isSocialLogin &&
                  (gender !== userDetail?.gender ||
                    birthYear !== (userDetail?.birth || '')) &&
                  (!gender || !birthYear))
              }
            >
              저장
            </Button>
          </div>
        </div>
      </div>
      <form
        className="hidden"
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
      >
        <button type="submit" />
      </form>
    </div>
  )
}

export default PasswordManagement
