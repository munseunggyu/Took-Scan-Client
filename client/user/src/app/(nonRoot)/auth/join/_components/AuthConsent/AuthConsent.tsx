'use client'

import { signUpOAuth } from '@/api'
import { ConsentItem } from '@/app/(nonRoot)/auth/join/_components/AuthConsent/ConsentItem'
import type { AgreementState } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { additionalTerm, termsData } from '@/components'
import { useMutation } from '@tanstack/react-query'
import { Button, CheckButton, InputField } from '@tookscan/components'
import { usePhoneAuth, useToast } from '@tookscan/hooks'
import { TermsType, type Term } from '@tookscan/types'
import { useRouter } from 'next/navigation'

export const AuthConsent = ({ isEasyLogin }: { isEasyLogin: boolean }) => {
  const { agreement, setAgreement, setStep, userInfo, setUserInfo } =
    useJoinContext()
  const {
    formValues,
    setFormValues,
    sendAuth,
    verifyAuth,
    timeLeft,
    formatTime,
  } = usePhoneAuth()

  const { showToast } = useToast()
  const router = useRouter()

  const { mutateAsync: signUpMutate } = useMutation({
    mutationKey: ['signUpOAuth'],
    mutationFn: () =>
      signUpOAuth({
        name: formValues.username,
        phone_number: formValues.phone,
        is_receive_email: agreement.email.checked || false,
        is_receive_sms: agreement.sms.checked || false,
      }),
  })

  const joinTerms: Term[] = [
    {
      id: 'joinTerms1',
      title: termsData.joinTerms1.title,
      content: termsData.joinTerms1.contents,
      is_required: true,
      is_visible: true,
      type: TermsType.SIGN_UP,
    },
    {
      id: 'joinTerms2',
      title: termsData.joinTerms2.title,
      content: termsData.joinTerms2.contents,
      is_required: true, // 예: 필수
      is_visible: true,
      type: TermsType.SIGN_UP,
    },
    {
      id: 'joinTerms3',
      title: termsData.joinTerms3.title,
      content: termsData.joinTerms3.contents,
      is_required: true,
      is_visible: true,
      type: TermsType.SIGN_UP,
    },
  ]

  const optionalTerms = ['email', 'sms'] as const

  const allTerms: Term[] = [...joinTerms, additionalTerm]

  const isAnyOptionalChecked = optionalTerms.some(
    (id) => agreement[id]?.checked,
  )

  const requiredAllChecked = joinTerms
    .filter((term) => term.is_required)
    .every((term) => agreement[term.id]?.checked ?? false)

  const allChecked =
    allTerms.every((term) => agreement[term.id]?.checked ?? false) &&
    optionalTerms.every((id) => agreement[id]?.checked ?? false)

  const isNextButtonEnabled =
    formValues.username.trim() !== '' &&
    formValues.phone.trim() !== '' &&
    formValues.verificationCode.trim() !== '' &&
    timeLeft > 0 &&
    requiredAllChecked

  return (
    <div className="flex w-full flex-col">
      {/* 입력 필드 */}
      <div className="flex flex-col gap-4">
        <InputField
          type="simple"
          placeholder="이름"
          value={formValues.username}
          onChange={(e) =>
            setFormValues({ ...formValues, username: e.target.value })
          }
        />
        <div className="flex items-center space-x-2">
          <InputField
            type="phone"
            placeholder="전화번호"
            value={formValues.phone}
            onChange={(e) =>
              setFormValues({ ...formValues, phone: e.target.value })
            }
          />
          <Button
            variant="primary"
            size="md"
            disabled={!formValues.username || !formValues.phone}
            onClick={() => sendAuth()}
          >
            인증 받기
          </Button>
        </div>
        {timeLeft > 0 && (
          <div className="mt-4 flex items-center space-x-2">
            <InputField
              type="simple"
              placeholder="인증번호 입력"
              value={formValues.verificationCode}
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  verificationCode: e.target.value,
                })
              }
              suffix={timeLeft > 0 ? formatTime(timeLeft) : '시간 초과'}
            />
          </div>
        )}
      </div>

      {/* 전체 동의 버튼 */}
      <div className="mt-4 flex items-center">
        <CheckButton
          size="lg"
          isChecked={allChecked}
          onClick={() => {
            setAgreement((prev: AgreementState) => {
              const shouldCheckAll = !allChecked
              const updated: AgreementState = { ...prev }

              // 모든 약관 + optional 항목을 shouldCheckAll로 세팅
              allTerms.forEach((term) => {
                updated[term.id] = {
                  required: term.is_required || false,
                  checked: shouldCheckAll,
                }
              })
              optionalTerms.forEach((id) => {
                updated[id] = { required: false, checked: shouldCheckAll }
              })

              return updated
            })
          }}
        />
        <span className="ml-1.5 text-black-600">전체 동의</span>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {joinTerms.map((term) => (
          <ConsentItem key={term.id} term={term} />
        ))}

        <ConsentItem
          key={additionalTerm.id}
          term={additionalTerm}
          isChecked={isAnyOptionalChecked}
          onClick={() => {
            const newState = !isAnyOptionalChecked
            setAgreement((prev: AgreementState) => {
              const updated = { ...prev }

              updated['privacy'] = { required: false, checked: newState }
              optionalTerms.forEach((id) => {
                updated[id] = { required: false, checked: newState }
              })

              return updated
            })
          }}
        />
      </div>

      <div className="mt-2 flex gap-x-4 rounded-md border border-gray-400 p-3">
        {optionalTerms.map((id) => (
          <div key={id} className="flex items-center gap-x-2">
            <CheckButton
              size="lg"
              isChecked={agreement[id]?.checked ?? false}
              onClick={() => {
                setAgreement((prev: AgreementState) => {
                  const updated = { ...prev }
                  const newState = !prev[id]?.checked

                  updated[id] = { required: false, checked: newState }
                  updated['privacy'] = {
                    required: false,
                    checked: optionalTerms.some((t) => updated[t]?.checked),
                  }

                  return updated
                })
              }}
            />
            <span className="text-black-600">{id.toUpperCase()}</span>
          </div>
        ))}
      </div>

      {/* 다음 버튼 */}
      <Button
        variant={isNextButtonEnabled ? 'primary' : 'disabled'}
        size="lg"
        disabled={!isNextButtonEnabled}
        onClick={() =>
          verifyAuth()
            .then((result) => {
              if (result.success && isEasyLogin) {
                signUpMutate()
                  .then((res) => {
                    if (res.success) {
                      router.push('/join/success')
                    } else {
                      showToast(res.error.message, 'error', 'warning-2')
                    }
                  })
                  .catch((error) => {
                    showToast(error?.error?.message, 'error', 'warning-2')
                  })
              } else if (result.success) {
                setUserInfo({
                  ...userInfo,
                  phone: formValues.phone,
                  username: formValues.username,
                })
                setStep(2)
              } else if (result.error) {
                showToast(result.error.message, 'error', 'warning-2')
              }
            })
            .catch((error) =>
              showToast(error.error.message, 'error', 'warning-2'),
            )
        }
        className="mt-4 w-full"
      >
        {isEasyLogin ? '가입 하기' : '다음'}
      </Button>
    </div>
  )
}
