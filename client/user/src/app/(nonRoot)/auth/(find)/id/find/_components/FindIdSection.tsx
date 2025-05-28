'use client'

import { useFindSerialIdMutation } from '@/api/auth'
import { usePhoneVerfication } from '@/hooks/usePhoneVerfication'
import { Button, InputField } from '@tookscan/components'
import { httpInstance } from '@tookscan/config'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

export const FindIdSection = () => {
  const router = useRouter()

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
      await findSerialId({ username, phone })

      router.replace(`/auth/id/find?step=foundId`)
    } catch (err) {
      console.error(err)
    }
  }
  const verifyAuthCode = async (phone: string, authCode: string) => {
    const response = await httpInstance.patch('auth/authentication-code', {
      json: {
        phone_number: phone.replace(/-/g, ''),
        authentication_code: authCode,
      },
    })

    return response.json()
  }
  const test = async () => {
    await verifyAuthCode(phone, '350574')
  }

  return (
    <div className="flex w-full flex-col px-6">
      <Button onClick={test}>test</Button>
      {/* 입력 필드 */}
      <form
        className="flex w-full flex-col gap-4"
        onSubmit={handleSubmit(handleFindSerialId)}
      >
        <div className="space-y-3">
          <InputField
            type="simple"
            placeholder="이름"
            {...register('username', {
              onChange: (e) => {
                const value = e.target.value
                setValue('username', value)
              },
            })}
          />

          <InputField
            type="simple"
            placeholder="전화번호"
            {...register('phone', {
              onChange: (e) => {
                const value = e.target.value
                setValue('phone', value)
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
            type="simple"
            placeholder="인증번호 입력"
            {...register('verificationCode', {
              onChange: (e) => {
                const value = e.target.value
                setValue('verificationCode', value)
              },
            })}
            disabled={timeLeft <= 0}
            suffix={timeLeft > 0 ? formattedTime : null}
          />
        </div>
        <Button
          className="w-full"
          variant="primary"
          size="md"
          // onClick={() => verifyAuth().then((res) => res.success && findId())}
          disabled={!username || !phone || !verificationCode || timeLeft <= 0}
        >
          다음
        </Button>
      </form>
    </div>
  )
}
