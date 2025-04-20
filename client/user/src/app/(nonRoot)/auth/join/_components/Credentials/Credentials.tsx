'use client'

import { signUpDefault } from '@/api'
import { useSignValidation } from '@/hooks/useSignValidation'
import { useMutation } from '@tanstack/react-query'
import { Button, InputField } from '@tookscan/components'
import ValidationInput from '@tookscan/components/ValidationInput'
import { useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'

export const Credentials = () => {
  const {
    userInfo,
    setUserInfo,
    idValidationMessage,
    doPasswordsMatch,
    agreement,
    isFormValid,
    idValidationList,
    pwValidationList,
    pwValidationMessage,
  } = useSignValidation()

  const { mutateAsync: signUpMutate } = useMutation({
    mutationKey: ['checkSerialId'],
    mutationFn: () =>
      signUpDefault({
        name: userInfo.username,
        serial_id: userInfo.serialId,
        password: userInfo.password,
        phone_number: userInfo.phone,
        is_receive_email: agreement.email.checked || false,
        is_receive_sms: agreement.sms.checked || false,
      }),
  })

  const router = useRouter()
  const { showToast } = useToast()

  return (
    <div className="flex w-full flex-col">
      <div className="space-y-4">
        <ValidationInput
          value={userInfo.serialId}
          onChange={(e) => {
            const value = e.target.value

            const hasSpecialOrKorean = /[^a-z0-9]/.test(value)
            if (hasSpecialOrKorean) return

            setUserInfo({ ...userInfo, serialId: value })
          }}
          allValidTxt={idValidationMessage.success}
          validationList={idValidationList}
          placeholder="아이디"
          aria-label="아이디 입력"
          aria-describedby="id-validation-message"
          type="simple"
          errTxt={idValidationMessage.error}
        />

        <ValidationInput
          value={userInfo.password}
          onChange={(e) => {
            let value = e.target.value
            if (value === ' ') return

            if (value.endsWith(' ')) {
              const trimmed = value.replace(/\s+/g, '')
              if (!trimmed) return
              value = trimmed
            }
            setUserInfo({ ...userInfo, password: value })
          }}
          allValidTxt={pwValidationMessage.success}
          validationList={pwValidationList}
          placeholder="비밀번호 입력"
          type="password"
          errTxt={pwValidationMessage.error}
        />

        <InputField
          type="password"
          placeholder="비밀번호 확인"
          value={userInfo.confirmPassword}
          onChange={(e) => {
            setUserInfo({ ...userInfo, confirmPassword: e.target.value })
          }}
          readOnly={!pwValidationMessage.success}
        />
        <p className="!mt-1 px-1 py-0.5 text-error caption1">
          {doPasswordsMatch === 2 ? '비밀번호가 일치하지 않습니다.' : '\u00A0'}
        </p>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="mt-8 w-full"
        onClick={() => {
          signUpMutate()
            .then((res) => {
              if (res.success) {
                router.push('/join/success')
              } else {
                showToast(res.error.message, 'error', 'warning-2')
              }
            })
            .catch((error) => {
              showToast(error.error.message, 'error', 'warning-2')
            })
        }}
        disabled={!isFormValid}
      >
        가입하기
      </Button>
    </div>
  )
}
