'use client'

import { useFindPasswordMutation, verifyAuthCode } from '@/api/auth'
import { useNoTookScanUser } from '@/app/(nonRoot)/auth/_hook/useNoTookScanUser'
import { useDevice } from '@/components/common/DeviceProvider'
import { usePhoneVerfication } from '@/hooks/usePhoneVerfication'
import { Button, InputField } from '@tookscan/components'
import type { ErrorRes } from '@tookscan/types'
import { formatPhone } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

interface FindPasswordForm {
  serial_id: string
  username: string
  phone: string
  authCode: string
}

interface Props {
  setSerialId: (serialId: string) => void
  setOldPassword: (oldPassword: string) => void
}

export const FindPassword = ({ setSerialId, setOldPassword }: Props) => {
  const { sendAuth, timeLeft, formattedTime } = usePhoneVerfication()
  const router = useRouter()
  const { isMobile } = useDevice()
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
  const { mutateAsync: findPassword } = useFindPasswordMutation(
    watch('serial_id')
  )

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
          setSerialId(serial_id)
          setOldPassword(res.data.temporary_password)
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-1 flex-col space-y-4 lg:min-h-[450px]"
    >
      <div className="space-y-2">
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
          {...register('phone', {
            onChange: (e) => {
              const formatted = formatPhone(e.target.value)
              setValue('phone', formatted)
            },
          })}
          inputMode="numeric"
        />
      </div>
      <Button
        type="button"
        variant="primary"
        size="md"
        className="w-full"
        onClick={handleSendAuth}
        disabled={!watch('serial_id') || !watch('username') || !watch('phone')}
      >
        인증번호 발송
      </Button>
      <InputField
        type="text"
        placeholder="인증번호 입력"
        {...register('authCode', {
          onChange: (e) => {
            const value = e.target.value
            setValue('authCode', value)
          },
        })}
        disabled={timeLeft <= 0}
        suffix={timeLeft > 0 ? formattedTime : null}
        suffixColor="text-blue-primary"
      />
      <div
        className="gap-2 lg:flex lg:px-[100px]"
        style={{
          marginTop: 'auto',
        }}
      >
        {!isMobile && (
          <Button
            onClick={() => router.back()}
            variant="secondary"
            size="md"
            className="w-full"
          >
            취소
          </Button>
        )}
        <Button
          className="mb-5 mt-auto w-full"
          variant="primary"
          size="md"
          type="submit"
          disabled={!authCode}
        >
          다음
        </Button>
      </div>
    </form>
  )
}
