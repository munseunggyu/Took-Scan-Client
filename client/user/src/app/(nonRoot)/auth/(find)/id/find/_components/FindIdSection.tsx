'use client'

import { useFindSerialIdMutation, verifyAuthCode } from '@/api/auth'
import { useAlreadySocialUser } from '@/app/(nonRoot)/auth/_hook/useAlreadySocialUser'
import { useNoTookScanUser } from '@/app/(nonRoot)/auth/_hook/useNoTookScanUser'
import { useDevice } from '@/components/common/DeviceProvider'
import { usePhoneVerfication } from '@/hooks/usePhoneVerfication'
import { Button, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import { formatPhone } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

export const FindIdSection = () => {
  const router = useRouter()
  const { isMobile } = useDevice()
  const { showToast } = useToast()

  const { notTookScanUser } = useNoTookScanUser()
  const { alreadySocialUser } = useAlreadySocialUser()

  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      username: '',
      phone: '',
      verificationCode: '',
    },
  })
  const username = watch('username')
  const phone = watch('phone')
  const verificationCode = watch('verificationCode')

  const { sendAuth, timeLeft, formattedTime } = usePhoneVerfication()

  const handleSendAuth = async () => {
    try {
      await sendAuth({ username, phone })
    } catch (err) {
      console.error(err)
    }
  }

  const { mutateAsync: findSerialId } = useFindSerialIdMutation()

  const handleFindSerialId = async () => {
    try {
      const res = await verifyAuthCode(phone, verificationCode)
      if (!res.success) return

      const idData = await findSerialId({ username, phone })
      if (idData.data.provider !== 'DEFAULT') {
        alreadySocialUser()
      } else {
        router.push(`/auth/id/found`)
      }
    } catch (err) {
      console.error(err)
      if ((err as ErrorRes)?.error.code === 40402) {
        notTookScanUser()
      } else {
        showToast(
          (err as ErrorRes)?.error?.message ??
            '알 수 없는 오류가 발생했습니다.',
          'error'
        )
      }
    }
  }

  return (
    <div className="flex w-full flex-1 flex-col px-6 lg:px-[40px]">
      <form
        className="flex w-full flex-1 flex-col gap-4"
        onSubmit={handleSubmit(handleFindSerialId)}
      >
        <div className="space-y-2">
          <InputField
            type="text"
            placeholder="이름"
            {...register('username', {
              onChange: (e) => {
                const value = e.target.value
                setValue('username', value)
              },
            })}
          />

          <InputField
            type="tel"
            inputMode="numeric"
            placeholder="전화번호"
            {...register('phone', {
              onChange: (e) => {
                const formatted = formatPhone(e.target.value)
                setValue('phone', formatted)
              },
            })}
          />
        </div>
        <Button
          variant="primary"
          size="md"
          className="w-full"
          type="button"
          disabled={!username || !phone}
          onClick={handleSendAuth}
        >
          인증 번호 발송
        </Button>
        <div className="flex items-center">
          <InputField
            type="text"
            placeholder="인증번호 입력"
            {...register('verificationCode', {
              onChange: (e) => {
                const value = e.target.value
                setValue('verificationCode', value)
              },
            })}
            disabled={timeLeft <= 0}
            suffix={timeLeft > 0 ? formattedTime : null}
            suffixColor="text-blue-primary"
          />
        </div>
        <div className="gap-2 lg:mt-8 lg:flex lg:px-[100px]">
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
            disabled={!username || !phone || !verificationCode || timeLeft <= 0}
          >
            다음
          </Button>
        </div>
      </form>
    </div>
  )
}
