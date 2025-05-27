'use client'
import { testPW, updatePW } from '@/api'
import { getUserDetail } from '@/api/user'
import StepSection from '@/components/SetpSection'
import { useQuery } from '@tanstack/react-query'
import { Button, InputField, TitleLabel } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { debounce } from 'lodash'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

const PasswordManagement = () => {
  const router = useRouter()

  const [isCurrentPwValid, setIsCurrentPwValid] = useState(false)
  const [currentPwError, setCurrentPwError] = useState('')

  // 비밀번호 관련 상태 관리: 기존비밀번호, 새 비밀번호, 새 비밀번호 확인
  const [passwordInfo, setPasswordInfo] = useState({
    current: '',
    new: '',
    confirm: '',
  })
  const stepData = {
    step1: {
      title: '계정 정보 수정',
      description: `저장 버튼을 눌러야 수정한 내용이 반영돼요.`,
    },
  }
  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  const { showToast } = useToast()

  // 유저 정보 쿼리
  const { data: userDetail } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  // debounce 함수 정의 (useRef로 메모이제이션)
  const debouncedTestPW = useRef(
    debounce(async (value: string) => {
      try {
        const res = await testPW(value)
        if (res?.data?.is_valid) {
          setIsCurrentPwValid(true)
          setCurrentPwError('')
        } else {
          setIsCurrentPwValid(false)
          setCurrentPwError('비밀번호를 다시 확인해주세요')
        }
      } catch {
        setIsCurrentPwValid(false)
        setCurrentPwError('비밀번호를 다시 확인해주세요')
      }
    }, 3000)
  )

  const handleSubmit = async () => {
    const { current, new: newPassword } = passwordInfo
    try {
      await updatePW(current, newPassword)
      setPasswordInfo({ current: '', new: '', confirm: '' })
      setIsCurrentPwValid(false)
      showToast('비밀번호를 수정했어요', 'success')
    } catch (error: unknown) {
      let errorMessage = '비밀번호 변경 중 오류가 발생했습니다.'
      if (error instanceof Error) {
        errorMessage = error.message
      } else if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof (error as { message: string }).message === 'string'
      ) {
        errorMessage = (error as { message: string }).message
      }
      setCurrentPwError(errorMessage)
    }
  }
  const handleInputChange = (key: keyof typeof passwordInfo, value: string) => {
    setPasswordInfo((prev) => ({ ...prev, [key]: value }))
    if (key === 'current') {
      setIsCurrentPwValid(false)
      setCurrentPwError('')
      if (value.length >= 8) {
        debouncedTestPW.current(value)
      } else {
        debouncedTestPW.current.cancel()
      }
    }
  }

  const isNewPwValid =
    /[a-zA-Z0-9!@#$%^&*()_\-=+]{8,20}/.test(passwordInfo.new) &&
    /[a-zA-Z]/.test(passwordInfo.new) &&
    /[0-9]/.test(passwordInfo.new) &&
    /[!@#$%^&*()_\-=+]/.test(passwordInfo.new)

  const isConfirmMatch = passwordInfo.new === passwordInfo.confirm

  const canSubmit =
    isCurrentPwValid &&
    isNewPwValid &&
    isConfirmMatch &&
    passwordInfo.current.length >= 8

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex w-full flex-col gap-8 px-6 pt-8">
        <StepSection stepData={stepData} handlePrevPage={handlePrevPage} />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <TitleLabel size="lg" title="아이디" />
            <InputField
              type="simple"
              value={userDetail?.serial_id ?? ''}
              readOnly
              className="max-w-full"
            />
          </div>
          <div className="flex flex-col gap-2">
            <TitleLabel size="lg" title="비밀번호" />
            {/* 기존 비밀번호 */}
            <InputField
              type="password"
              name="current"
              value={passwordInfo.current}
              onChange={(e) => handleInputChange('current', e.target.value)}
              placeholder="현재 비밀번호 입력"
              className="max-w-full"
            />
            {currentPwError && (
              <p className="text-error mb-2 text-xs">
                비밀번호를 다시 확인해주세요
              </p>
            )}

            <InputField
              type="password"
              name="new"
              value={passwordInfo.new}
              onChange={(e) => handleInputChange('new', e.target.value)}
              placeholder="변경할 비밀번호 입력"
              className="max-w-full"
              disabled={!isCurrentPwValid}
            />
            {/* 비밀번호 조건 체크 UI */}
            <div className="mb-2 flex gap-2 text-sm text-gray-400">
              <span
                className={
                  /[a-zA-Z0-9!@#$%^&*()_\-=+]{8,20}/.test(passwordInfo.new)
                    ? 'text-blue-500'
                    : ''
                }
              >
                ✓ 8~20자
              </span>
              <span
                className={
                  /[a-zA-Z]/.test(passwordInfo.new) ? 'text-blue-500' : ''
                }
              >
                ✓ 영문
              </span>
              <span
                className={
                  /[0-9]/.test(passwordInfo.new) ? 'text-blue-500' : ''
                }
              >
                ✓ 숫자
              </span>
              <span
                className={
                  /[!@#$%^&*()_\-=+]/.test(passwordInfo.new)
                    ? 'text-blue-500'
                    : ''
                }
              >
                ✓ 특수문자
              </span>
            </div>

            <InputField
              type="password"
              name="confirm"
              value={passwordInfo.confirm}
              onChange={(e) => handleInputChange('confirm', e.target.value)}
              placeholder="변경할 비밀번호 확인"
              className="max-w-full"
              disabled={!isCurrentPwValid}
            />
            {passwordInfo.confirm && !isConfirmMatch && (
              <p className="text-error mb-2 text-xs">
                비밀번호가 일치하지 않습니다.
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="flex w-full">
        <Button
          type="button"
          variant="blue_shadow"
          size="md"
          className="mt-[100px] h-[60px] min-w-0 flex-[1_1_0%] rounded-none"
          onClick={handlePrevPage}
        >
          닫기
        </Button>
        <Button
          type="button"
          variant="primary"
          size="md"
          className="mt-[100px] h-[60px] min-w-0 flex-[2_2_0%] rounded-none"
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          저장
        </Button>
      </div>
    </div>
  )
}

export default PasswordManagement
