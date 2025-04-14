'use client'

import { signUpOAuth } from '@/api'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { additionalTerm, termsData } from '@/components'
import { useMutation } from '@tanstack/react-query'
import { Button, InputField } from '@tookscan/components'
import { usePhoneAuth, useToast } from '@tookscan/hooks'
import { TermsType, type Term } from '@tookscan/types'
import { useRouter } from 'next/navigation'
import SignupTerms from './SignupTerms'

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

      <SignupTerms
        allChecked={allChecked}
        setAgreement={setAgreement}
        agreement={agreement}
        additionalTerm={additionalTerm}
        joinTerms={joinTerms}
      />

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
