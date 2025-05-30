'use client'

import { useFindPasswordMutation, verifyAuthCode } from '@/api/auth'
import { useNoTookScanUser } from '@/app/(nonRoot)/auth/_hook/useNoTookScanUser'
import { usePhoneVerfication } from '@/hooks/usePhoneVerfication'
import { Button, InputField } from '@tookscan/components'
import type { ErrorRes } from '@tookscan/types'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

interface FindPasswordForm {
  serial_id: string
  username: string
  phone: string
  authCode: string
}

export const FindPassword = () => {
  const { sendAuth, timeLeft, formattedTime } = usePhoneVerfication()
  const router = useRouter()
  const { notTookScanUser } = useNoTookScanUser()
  const { register, handleSubmit, watch, setValue } = useForm<FindPasswordForm>(
    {
      defaultValues: {
        serial_id: '',
        username: '',
        phone: '',
        authCode: '',
      },
    }
  )
  const { mutateAsync: findPassword } = useFindPasswordMutation()

  const username = watch('username')
  const phone = watch('phone')
  const serial_id = watch('serial_id')
  const authCode = watch('authCode')
  const handleSendAuth = async () => {
    try {
      await sendAuth({ username, phone })
    } catch (err) {
      console.error(err)
    }
  }

  const onSubmit = async () => {
    try {
      const res = await verifyAuthCode(phone, authCode)
      if (res.success) {
        const res = await findPassword({ serial_id, phone_number: phone })
        if (res.success) {
          router.replace('/auth/password/reset?step=foundPassword')
        }
      }
    } catch (err) {
      console.error(err)
      if ((err as ErrorRes)?.error.code === 40402) {
        notTookScanUser()
      }
    }
  }

  return (
    <div className="px-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-3">
          <InputField
            placeholder="아이디 입력"
            {...register('serial_id', { required: true })}
          />
          <InputField
            placeholder="이름 입력"
            {...register('username', { required: true })}
          />
          <InputField
            placeholder="휴대폰 번호 입력"
            {...register('phone', { required: true })}
          />
        </div>
        <Button
          type="button"
          variant="primary"
          size="md"
          className="w-full"
          onClick={handleSendAuth}
          disabled={
            !watch('serial_id') || !watch('username') || !watch('phone')
          }
        >
          인증번호 발송
        </Button>
        <InputField
          type="simple"
          placeholder="인증번호 입력"
          {...register('authCode', {
            onChange: (e) => {
              const value = e.target.value
              setValue('authCode', value)
            },
          })}
          disabled={timeLeft <= 0}
          suffix={timeLeft > 0 ? formattedTime : null}
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full"
          disabled={!authCode}
        >
          다음
        </Button>
      </form>
    </div>
  )
}
