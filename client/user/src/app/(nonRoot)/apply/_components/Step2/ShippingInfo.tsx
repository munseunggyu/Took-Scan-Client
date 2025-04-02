'use client'
import { applyCoupon, getUserSummaries, testEmail } from '@/api'
import { Section } from '@/app/(nonRoot)/apply/_components'
import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'
import { hasNonDropBooks } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import type { ApplyCouponRes } from '@/types'
import { isPromotion } from '@/utils'
import { useMutation, useQuery } from '@tanstack/react-query'
import { sendAuthCode, verifyAuthCode } from '@tookscan/api'
import {
  Button,
  ConsentLabel,
  InputField,
  SearchAddress,
  TitleLabel,
} from '@tookscan/components'
import { useAuth, useModal, useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import type { ApplySteps } from '@/app/(nonRoot)/apply/_types/funnel'

const formatPhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11) {
    return digits.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  }
  return phone
}

type Step2Context = ApplySteps['Step2']

const isStep2Context = (
  context: ApplySteps[keyof ApplySteps]
): context is Step2Context => {
  return 'shippingInfo' in context
}

const ShippingInfo = React.memo(() => {
  const { context, setStep } = useApplyFunnel()
  const { showToast } = useToast()
  const { isLogin } = useAuth()
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>({
    recipient: '',
    phone: '',
    email: '',
    address: '',
    region_1depth_name: '',
    region_2depth_name: '',
    region_3depth_name: '',
    addressDetail: '',
    longitude: 0,
    latitude: 0,
    request: '',
  })
  const [isSameAsDefault, setIsSameAsDefault] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [verificationCode, setVerificationCode] = useState('')
  const [showVerificationInput, setShowVerificationInput] = useState(false)
  const [isSendingAuthCode, setIsSendingAuthCode] = useState(false)
  const [isVerifyingAuth, setIsVerifyingAuth] = useState(false)
  const [isPhoneValid, setIsPhoneValid] = useState(false)
  const [isVerificationValid, setIsVerificationValid] = useState(false)
  const [timeLeft, setTimeLeft] = useState(90)
  const [isTestEmailSent, setIsTestEmailSent] = useState(false)

  const { data } = useQuery({
    queryKey: ['userSummaries'],
    queryFn: getUserSummaries,
    enabled: isLogin,
  })

  const { mutate: couponMutate } = useMutation<ApplyCouponRes, ErrorRes>({
    mutationKey: ['coupon'],
    mutationFn: () => applyCoupon(context.shippingInfo.coupon || '', isLogin),
    onSuccess: (data) => {
      if (data.success) {
        setStep('Step2', {
          ...context,
          couponInfo: data.data,
        })
        showToast('쿠폰이 적용되었습니다.', 'success', 'check')
      } else {
        showToast(
          data.error?.message || '쿠폰 적용에 실패했습니다.',
          'error',
          'warning-2'
        )
      }
    },
    onError: (error) => {
      showToast(error.error.message, 'error', 'warning-2')
    },
  })

  useEffect(() => {
    if (isStep2Context(context)) {
      setShippingInfo(context.shippingInfo)
    }
  }, [context])

  useEffect(() => {
    if (data) {
      setStep('Step2', {
        ...context,
        shippingInfo: {
          recipient: context.shippingInfo.recipient || data.name || '',
          phone:
            context.shippingInfo.phone || formatPhone(data.phone_number || ''),
          email: context.shippingInfo.email || data.email || '',
          address:
            context.shippingInfo.address || data.address?.address_name || '',
          addressDetail:
            context.shippingInfo.addressDetail ||
            data.address?.address_detail ||
            '',
          region_1depth_name:
            context.shippingInfo.region_1depth_name ||
            data.address?.region_1depth_name ||
            '',
          region_2depth_name:
            context.shippingInfo.region_2depth_name ||
            data.address?.region_2depth_name ||
            '',
          region_3depth_name:
            context.shippingInfo.region_3depth_name ||
            data.address?.region_3depth_name ||
            '',
          region_4depth_name:
            context.shippingInfo.region_4depth_name ||
            data.address?.region_4depth_name ||
            '',
          longitude:
            context.shippingInfo.longitude || data.address?.longitude || 0,
          latitude:
            context.shippingInfo.latitude || data.address?.latitude || 0,
          request: context.shippingInfo.request || '',
        },
      })
      setIsSameAsDefault(true)
      setIsVerified(true)
    }
  }, [data])

  useEffect(() => {
    if (data) {
      const isSame =
        context.shippingInfo.recipient === (data.name || '') &&
        context.shippingInfo.phone === formatPhone(data.phone_number || '') &&
        context.shippingInfo.email === (data.email || '') &&
        context.shippingInfo.address === (data.address?.address_name || '') &&
        context.shippingInfo.addressDetail ===
          (data.address?.address_detail || '')

      setIsSameAsDefault(isSame)
    }
  }, [context.shippingInfo, data])

  useEffect(() => {
    if (showVerificationInput && !isVerified && timeLeft > 0) {
      const timerInterval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timerInterval)
    }
  }, [showVerificationInput, isVerified, timeLeft])

  const handleSendAuthCode = async () => {
    setIsSendingAuthCode(true)
    await sendAuthCode(
      context.shippingInfo.recipient,
      context.shippingInfo.phone
    )
    showToast('인증번호가 전송되었습니다', 'success', 'check')
    setShowVerificationInput(true)
    setTimeLeft(90)
    setIsSendingAuthCode(false)
  }

  const handleVerifyAuthCode = async () => {
    setIsVerifyingAuth(true)

    try {
      const response = await verifyAuthCode(
        context.shippingInfo.phone,
        verificationCode
      )
      if (!response.success) {
        throw new Error(response.error?.message || '인증에 실패했습니다.')
      }
      showToast('휴대폰 인증이 완료되었습니다.', 'success', 'check')
      setIsVerified(true)
    } catch (error: unknown) {
      let errorMessage = '인증에 실패했습니다.'

      if (error instanceof Error) {
        errorMessage = error.message
      } else if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error
      ) {
        errorMessage =
          typeof error.message === 'string' ? error.message : errorMessage
      }

      showToast(errorMessage, 'error', 'warning-2')
      setVerificationCode('')
    } finally {
      setIsVerifyingAuth(false)
    }
  }

  useEffect(() => {
    setIsPhoneValid(context.shippingInfo.phone.replace(/\D/g, '').length === 11)
  }, [context.shippingInfo.phone])

  useEffect(() => {
    if (
      data &&
      context.shippingInfo.phone === formatPhone(data.phone_number || '')
    ) {
      setShowVerificationInput(false)
      setIsVerified(true)
      setVerificationCode('')
      setIsVerificationValid(false)
    }
  }, [context.shippingInfo.phone, data])

  useEffect(() => {
    if (isTestEmailSent) {
      const timer = setTimeout(() => {
        setIsTestEmailSent(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isTestEmailSent, context.shippingInfo.email])

  const handleChange = (
    key: keyof ShippingInfoType,
    value: string | number
  ) => {
    setShippingInfo((prev) => ({ ...prev, [key]: value }))
  }

  const handleAddressSelect = (address: string) => {
    setShippingInfo((prev) => ({ ...prev, address }))
  }

  const formattedTime = `${Math.floor(timeLeft / 60)}:${String(
    timeLeft % 60
  ).padStart(2, '0')}`

  const isStep1Context = (ctx: any): ctx is ApplySteps['Step1'] => {
    return ctx && !('shippingInfo' in ctx)
  }

  if (!('shippingInfo' in context)) {
    return null
  }

  const currentContext = context as ApplySteps['Step2']

  return (
    <div className="flex w-full flex-col gap-4">
      <Section>
        <TitleLabel
          size="lg"
          type="required"
          title="1. 받는 분"
          description="받으실 분의 이름을 입력해주세요."
        />
        <InputField
          type="simple"
          value={shippingInfo.recipient}
          onChange={(e) => handleChange('recipient', e.target.value)}
          placeholder="홍길동"
          className="max-w-full"
        />
      </Section>

      <Section>
        <TitleLabel
          size="lg"
          type="required"
          title="2. 연락처"
          description="받으실 분의 연락처를 입력해주세요."
        />
        <div
          className={clsx(
            'flex gap-2',
            isSameAsDefault
              ? 'text-black'
              : isVerified
                ? 'opacity-50'
                : 'text-black opacity-100'
          )}
        >
          <InputField
            type="phone"
            value={shippingInfo.phone}
            onChange={(e) => {
              const rawValue = e.target.value
              setIsPhoneValid(rawValue.length >= 11)
              handleChange('phone', rawValue)
              if (data && rawValue === formatPhone(data.phone_number || '')) {
                setIsVerified(true)
                setShowVerificationInput(false)
                setVerificationCode('')
                setIsVerificationValid(false)
              } else {
                setIsVerified(false)
                setShowVerificationInput(false)
                setVerificationCode('')
                setIsVerificationValid(false)
              }
            }}
            placeholder="010-0000-0000"
            className="max-w-full"
          />

          <Button
            size="md"
            onClick={handleSendAuthCode}
            disabled={
              !isPhoneValid ||
              isSendingAuthCode ||
              shippingInfo.recipient.trim() === '' ||
              (showVerificationInput && timeLeft > 0) ||
              isVerified
            }
            className="px-6 py-3"
          >
            인증받기
          </Button>
        </div>
      </Section>

      {showVerificationInput && (
        <Section>
          <TitleLabel size="lg" type="required" title="인증번호" />
          <div className={clsx('flex gap-2', isVerified && 'opacity-50')}>
            <InputField
              type="simple"
              value={verificationCode}
              onChange={(e) => {
                const input = e.target as HTMLInputElement
                let rawValue = input.value.replace(/\D/g, '')
                if (rawValue.length > 6) {
                  rawValue = rawValue.slice(0, 6)
                }
                setVerificationCode(rawValue)
                setIsVerificationValid(rawValue.length >= 6)
              }}
              placeholder="인증번호"
              disabled={isVerified}
              suffix={isVerified ? '' : formattedTime}
            />

            <Button
              size="md"
              onClick={handleVerifyAuthCode}
              disabled={isVerifyingAuth || !isVerificationValid || isVerified}
              className="px-6 py-3"
            >
              인증하기
            </Button>
          </div>
        </Section>
      )}

      <Section>
        <TitleLabel
          size="lg"
          type="required"
          title="3. 이메일"
          description="받으실 분의 이메일을 입력해주세요."
        />
        <div className="flex flex-row gap-2">
          <InputField
            type="simple"
            value={shippingInfo.email}
            onChange={(e) => {
              handleChange('email', e.target.value)
              setIsTestEmailSent(false)
            }}
            placeholder="example@email.com"
            className="max-w-full"
          />
          <Button
            size="md"
            className="whitespace-nowrap px-6 py-3"
            onClick={async () => {
              setIsTestEmailSent(true)
              try {
                await testEmail(shippingInfo.email)
                showToast(
                  '테스트 메일을 전송 했습니다.',
                  'success',
                  'mail-heart'
                )
              } catch (error) {
                showToast(
                  '테스트 메일 전송에 실패했습니다.',
                  'error',
                  'warning-2'
                )
              }
            }}
            disabled={!shippingInfo.email || isTestEmailSent}
          >
            테스트 메일 발송
          </Button>
        </div>
      </Section>

      <Section>
        <TitleLabel
          size="lg"
          type="required"
          title="4. 주소"
          description="받으실 주소를 입력해주세요."
        />
        <div className="flex flex-col gap-2">
          <InputField
            type="simple"
            value={shippingInfo.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="주소를 입력해주세요"
            className="max-w-full"
          />
          <InputField
            type="simple"
            value={shippingInfo.addressDetail}
            onChange={(e) => handleChange('addressDetail', e.target.value)}
            placeholder="상세주소를 입력해주세요"
            className="max-w-full"
          />
        </div>
      </Section>

      <Section>
        <TitleLabel
          size="lg"
          type="optional"
          title="5. 요청사항"
          description="배송 시 요청사항이 있다면 입력해주세요."
        />
        <InputField
          type="simple"
          value={shippingInfo.request}
          onChange={(e) => handleChange('request', e.target.value)}
          placeholder="요청사항을 입력해주세요"
          className="max-w-full"
        />
      </Section>

      <Section>
        <TitleLabel
          size="lg"
          type="default"
          title="할인 쿠폰"
          description="쿠폰 코드를 입력하면 즉시 할인혜택이 적용됩니다."
        />
        <div className="flex flex-row gap-2">
          <InputField
            type="simple"
            value={context.shippingInfo.coupon}
            onChange={(e) =>
              setStep('Step2', {
                ...context,
                shippingInfo: {
                  ...context.shippingInfo,
                  coupon: e.target.value,
                },
              })
            }
            placeholder="쿠폰 코드"
          />
          <Button
            size="md"
            className="whitespace-nowrap px-6 py-3"
            onClick={() => {
              couponMutate()
            }}
          >
            쿠폰 적용
          </Button>
        </div>
      </Section>

      <Button
        size="lg"
        variant="primary"
        onClick={() => {
          const step2Context = context as ApplySteps['Step2']
          setStep('Step3', {
            ...step2Context,
            shippingInfo,
            terms: {},
          })
        }}
        disabled={
          !shippingInfo.recipient ||
          !shippingInfo.phone ||
          !shippingInfo.email ||
          !shippingInfo.address ||
          !shippingInfo.addressDetail
        }
        className="w-full"
      >
        다음
      </Button>
    </div>
  )
})

export default ShippingInfo
