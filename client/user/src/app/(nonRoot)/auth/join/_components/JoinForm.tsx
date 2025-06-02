'use client'

import { signUpDefault, signUpOAuth } from '@/api'
import { AuthConsent, Credentials } from '@/app/(nonRoot)/auth/join/_components'
import type { SignUpRes } from '@/types'
import { useMutation } from '@tanstack/react-query'
import { verifyAuthCode } from '@tookscan/api'
import { useToast } from '@tookscan/hooks'
import type { ErrorRes, VerifyAuthCodeRes } from '@tookscan/types'
import { useRouter, useSearchParams } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'

export type SignupFormData = {
  // 1단계 필드
  username: string
  phone: string
  verificationCode: string
  isVerified: boolean
  isEasyLogin: boolean

  // 약관동의 필드
  joinTerms1: boolean
  joinTerms2: boolean
  joinTerms3: boolean
  emailConsent: boolean
  smsConsent: boolean
  allTermsAgreed: boolean

  // 2단계 필드
  serialId: string
  password: string
  confirmPassword: string
}

interface JoinFormProps {
  step: number
  handleStep: (step: number) => void
}

export const JoinForm = ({ step, handleStep }: JoinFormProps) => {
  const searchParams = useSearchParams()
  const isEasyLogin = searchParams.get('provider') === 'easy'
  const { showToast } = useToast()
  const router = useRouter()

  const methods = useForm<SignupFormData>({
    mode: 'onChange',
    defaultValues: {
      // 1단계 필드
      username: '',
      phone: '',
      verificationCode: '',
      isVerified: false,
      isEasyLogin: false,

      // 약관동의 필드
      joinTerms1: false,
      joinTerms2: false,
      joinTerms3: false,
      emailConsent: false,
      smsConsent: false,
      allTermsAgreed: false,

      // 2단계 필드
      serialId: '',
      password: '',
      confirmPassword: '',
    },
  })

  const { mutateAsync: verifyAuth } = useMutation<
    VerifyAuthCodeRes,
    ErrorRes,
    SignupFormData
  >({
    mutationKey: ['verifyAuthCode'],
    mutationFn: (data) => verifyAuthCode(data.phone, data.verificationCode),
    onSuccess: (data) => {
      if (data.success) {
        showToast('인증이 완료되었습니다.', 'success', 'check')
        return true
      } else if (!data.success && data.error) {
        showToast(
          data.error?.message ?? '알 수 없는 오류가 발생했습니다.',
          'error',
          'warning-2'
        )
      }
    },
    onError: (err) => {
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error',
        'warning-2'
      )
      return false
    },
  })

  const { mutateAsync: signUpOauthMutate } = useMutation<
    SignUpRes,
    Error,
    SignupFormData
  >({
    mutationKey: ['signUpOAuth'],
    mutationFn: (data) =>
      signUpOAuth({
        name: data.username,
        phone_number: data.phone,
        is_receive_email: data.emailConsent || false,
        is_receive_sms: data.smsConsent || false,
      }),
  })

  const handleStepOneComplete = () => {
    const formData = methods.getValues()

    verifyAuth(formData)
      .then((result) => {
        if (result.success) {
          if (isEasyLogin) {
            signUpOauthMutate(formData)
              .then((res) => {
                if (res.success) {
                  router.push('/join/success')
                } else {
                  showToast(
                    res.error?.message ?? '알 수 없는 오류가 발생했습니다.',
                    'error',
                    'warning-2'
                  )
                }
              })
              .catch((error) => {
                showToast(
                  error?.error?.message ?? '알 수 없는 오류가 발생했습니다.',
                  'error',
                  'warning-2'
                )
              })
          } else {
            handleStep(2)
          }
        } else if (result.error) {
          showToast(
            result.error?.message ?? '알 수 없는 오류가 발생했습니다.',
            'error',
            'warning-2'
          )
        }
      })
      .catch((error) =>
        showToast(
          error?.error?.message ?? '알 수 없는 오류가 발생했습니다.',
          'error',
          'warning-2'
        )
      )
  }

  const { mutateAsync: signUpMutate } = useMutation<
    SignUpRes,
    Error,
    SignupFormData
  >({
    mutationKey: ['checkSerialId'],
    mutationFn: (data) =>
      signUpDefault({
        name: data.username,
        serial_id: data.serialId,
        password: data.password,
        phone_number: data.phone.replace(/-/g, ''),
        is_receive_email: data.emailConsent || false,
        is_receive_sms: data.smsConsent || false,
      }),
  })

  const handleStepTwoComplete = () => {
    const formData = methods.getValues()

    signUpMutate(formData)
      .then((res) => {
        if (res.success) {
          router.push('/join/success')
        } else {
          showToast(
            res.error?.message ?? '알 수 없는 오류가 발생했습니다.',
            'error',
            'warning-2'
          )
        }
      })
      .catch((error) => {
        showToast(
          error?.error?.message ?? '알 수 없는 오류가 발생했습니다.',
          'error',
          'warning-2'
        )
      })
  }

  return (
    <FormProvider {...methods}>
      <div className="flex w-full max-w-[32rem] flex-col items-center justify-center gap-10 rounded-lg bg-white p-4">
        {/* {!isEasyLogin && <StepIndicator currentStep={step} />} */}
        {step === 1 && (
          <AuthConsent
            isEasyLogin={isEasyLogin}
            onComplete={handleStepOneComplete}
          />
        )}
        {step === 2 && <Credentials onComplete={handleStepTwoComplete} />}
      </div>
    </FormProvider>
  )
}
