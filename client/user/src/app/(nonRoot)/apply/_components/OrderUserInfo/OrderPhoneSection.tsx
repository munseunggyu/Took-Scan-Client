import { useVerificationFlow } from '@/app/(nonRoot)/auth/_hook/verification'
import { verifyPhone } from '@/app/(nonRoot)/auth/join/_utils/validate'
import { Button, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { OrderFieldTitle } from '.'

interface Props {
  onChange: (value: string) => void
  originPhone?: string
  username?: string
  isEditing: boolean
  toggleEditing: (value: boolean) => void
}

export function OrderPhoneSection({
  onChange,
  username,
  originPhone,
  isEditing,
  toggleEditing,
}: Props) {
  const phoneFieldName = 'phone_number'
  const { showToast } = useToast()
  const [changedComplete, setChangedComplete] = useState(false)
  const { register, setValue, watch } = useForm({
    mode: 'onChange',
    defaultValues: {
      verificationCode: '',
      [phoneFieldName]: originPhone || '',
    },
  })
  // const [isEditing, setIsEditing] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [isSendVerification, setIsSendVerification] = useState(false)
  const {
    isSending,
    isCooldown,
    cooldownTime,
    isBlocked,
    verificationTimer,
    isVerificationExpired,
    verificationError,
    isVerifying,
    verifyCode,
    sendVerification,
  } = useVerificationFlow()

  const phoneValue = watch(phoneFieldName)
  const verificationCode = watch('verificationCode')

  //   verifyPhone
  const handleToggleEdit = () => {
    toggleEditing(true)
  }
  const isPhoneValid = verifyPhone(phoneValue || '')

  function onVerifyClick() {
    if (!verificationCode || isVerificationExpired) return
    verifyCode(
      { phone: phoneValue || '', verificationCode },
      {
        onSuccess: () => {
          setIsVerified(false)
          onChange(phoneValue || '')
          setIsSendVerification(false)
          toggleEditing(false)
          setChangedComplete(true)
          showToast('본인인증이 완료되었어요.', 'success')
        },
        onError: () => setIsVerified(false),
      }
    )
  }

  // 인증번호 발송
  function onSendClick() {
    if (isBlocked) {
      showToast('30분 동안 인증번호 발송이 제한됩니다.')
      return
    }
    sendVerification(username || '', phoneValue || '')
    setIsSendVerification(true)
  }
  useEffect(() => {
    if (isEditing) {
      setValue(phoneFieldName, '')
      setChangedComplete(false)
    } else {
      if (changedComplete) return
      setValue(phoneFieldName, originPhone || '')
    }
  }, [isEditing])

  return (
    <div className="space-y-2">
      <OrderFieldTitle
        title="휴대폰 번호"
        description="카카오 알림톡으로 주문 및 배송 안내를 보내드려요."
        editable={!isEditing}
        onEdit={handleToggleEdit}
      />
      <div className="flex gap-2">
        <InputField
          {...register('phone_number')}
          inputMode="numeric"
          type="tel"
          className="h-[46px]"
          placeholder="휴대폰 번호 입력"
          onChange={(e) => {
            const formatted = formatPhone(e.target.value)
            setValue(phoneFieldName, formatted)
          }}
          readOnly={!isEditing}
        />
        {isEditing && (
          <>
            <Button
              type="button"
              size="md"
              variant="secondary"
              onClick={onSendClick}
              disabled={
                !isPhoneValid ||
                isSending ||
                isVerified ||
                isCooldown ||
                isBlocked
              }
              className="h-[2.875rem] w-fit whitespace-nowrap px-6 py-3"
            >
              {/* (${cooldownTime}s) */}
              {isCooldown && cooldownTime > 0
                ? `인증번호 재발송 `
                : '인증번호 발송'}
            </Button>
          </>
        )}
      </div>
      {isEditing && isSendVerification && (
        <div className="flex flex-col gap-2">
          <InputField
            {...register('verificationCode')}
            className="max-w-full"
            type="text"
            onChange={(e) =>
              setValue(
                'verificationCode',
                e.target.value.replace(/\D/g, '').slice(0, 6)
              )
            }
            placeholder="인증번호"
            readOnly={isVerified}
            suffix={
              verificationTimer && (
                <span className={clsx(isVerificationExpired && 'text-error')}>
                  {verificationTimer}
                </span>
              )
            }
          />

          <Button
            type="button"
            onClick={onVerifyClick}
            disabled={
              isVerifying ||
              verificationCode.length !== 6 ||
              isVerificationExpired ||
              isVerified
            }
            className="h-[2.875rem] w-full px-6 py-3"
          >
            {isVerified ? '본인인증 완료' : '인증하기'}
          </Button>
          {(verificationError || isVerificationExpired) && !isVerified && (
            <div className="text-error caption1 mt-1">
              {verificationError ||
                '입력할 수 있는 시간이 지났어요. 인증번호를 다시 발송해주세요.'}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
