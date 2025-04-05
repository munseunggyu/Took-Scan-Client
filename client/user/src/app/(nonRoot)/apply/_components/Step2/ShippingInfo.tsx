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
import React, { useCallback, useEffect, useState, useMemo } from 'react'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { debounce } from 'lodash'

const formatPhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11) {
    return digits.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  }
  return phone
}

const INITIAL_SHIPPING_INFO: ShippingInfoType = {
  recipient: '',
  phone: '',
  email: '',
  address: '',
  addressDetail: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  longitude: 0,
  latitude: 0,
  request: '',
  coupon: '',
}

const ShippingInfo = React.memo(() => {
  const { context, setStep } = useApplyFunnel()
  const { showToast } = useToast()
  const { openModal, closeModal } = useModal()
  const { isLogin } = useAuth()

  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(
    'shippingInfo' in context ? context.shippingInfo : INITIAL_SHIPPING_INFO
  )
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

  // 컨텍스트 업데이트를 디바운스 처리
  const updateContext = useMemo(
    () =>
      debounce((newShippingInfo: ShippingInfoType) => {
        setStep('Step2', {
          ...context,
          shippingInfo: newShippingInfo,
        })
      }, 300),
    [context, setStep]
  )

  // 입력값 변경 핸들러
  const handleChange = useCallback(
    (key: keyof ShippingInfoType, value: string | number) => {
      const updatedInfo = { ...shippingInfo, [key]: value }
      setShippingInfo(updatedInfo)
      if (isSameAsDefault) {
        setIsSameAsDefault(false)
      }
      updateContext(updatedInfo)
    },
    [shippingInfo, isSameAsDefault, updateContext]
  )

  // 쿠폰 적용 뮤테이션
  const { mutate: couponMutate } = useMutation<ApplyCouponRes, ErrorRes>({
    mutationKey: ['coupon'],
    mutationFn: () => applyCoupon(shippingInfo.coupon || '', isLogin),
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

  // 사용자 정보 동기화
  useEffect(() => {
    if (data && !shippingInfo.recipient) {
      const updatedInfo = {
        ...shippingInfo,
        recipient: data.name || '',
        phone: formatPhone(data.phone_number || ''),
        email: data.email || '',
        address: data.address?.address_name || '',
        addressDetail: data.address?.address_detail || '',
        region_1depth_name: data.address?.region_1depth_name || '',
        region_2depth_name: data.address?.region_2depth_name || '',
        region_3depth_name: data.address?.region_3depth_name || '',
        region_4depth_name: data.address?.region_4depth_name || '',
        longitude: data.address?.longitude || 0,
        latitude: data.address?.latitude || 0,
      }
      setShippingInfo(updatedInfo)
      updateContext(updatedInfo)
      setIsSameAsDefault(true)
      setIsVerified(true)
    }
  }, [data, shippingInfo.recipient, updateContext])

  // 인증번호 타이머
  useEffect(() => {
    if (showVerificationInput && !isVerified && timeLeft > 0) {
      const timerInterval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timerInterval)
    }
  }, [showVerificationInput, isVerified, timeLeft])

  // 전화번호 유효성 검사
  useEffect(() => {
    setIsPhoneValid(shippingInfo.phone.replace(/\D/g, '').length === 11)
  }, [shippingInfo.phone])

  // 전화번호 인증 상태 확인
  useEffect(() => {
    if (data && shippingInfo.phone === formatPhone(data.phone_number || '')) {
      setShowVerificationInput(false)
      setIsVerified(true)
      setVerificationCode('')
      setIsVerificationValid(false)
    }
  }, [shippingInfo.phone, data])

  // 테스트 이메일 타이머
  useEffect(() => {
    if (isTestEmailSent) {
      const timer = setTimeout(() => {
        setIsTestEmailSent(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isTestEmailSent])

  // 인증번호 발송 핸들러
  const handleSendAuthCode = useCallback(async () => {
    setIsSendingAuthCode(true)
    try {
      await sendAuthCode(shippingInfo.recipient, shippingInfo.phone)
      showToast('인증번호가 전송되었습니다', 'success', 'check')
      setShowVerificationInput(true)
      setTimeLeft(90)
    } finally {
      setIsSendingAuthCode(false)
    }
  }, [shippingInfo.recipient, shippingInfo.phone, showToast])

  // 인증번호 확인 핸들러
  const handleVerifyAuthCode = useCallback(async () => {
    setIsVerifyingAuth(true)
    try {
      const response = await verifyAuthCode(
        shippingInfo.phone,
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
      }
      showToast(errorMessage, 'error', 'warning-2')
      setVerificationCode('')
    } finally {
      setIsVerifyingAuth(false)
    }
  }, [shippingInfo.phone, verificationCode, showToast])

  // 회원정보 동기화 핸들러
  const handleSyncUserInfo = useCallback(async () => {
    if (!isLogin) return

    if (isSameAsDefault) {
      setShippingInfo(INITIAL_SHIPPING_INFO)
      updateContext(INITIAL_SHIPPING_INFO)
      setIsSameAsDefault(false)
      setIsVerified(false)
    } else {
      try {
        const data = await getUserSummaries()
        if (data !== null) {
          const updatedInfo = {
            ...INITIAL_SHIPPING_INFO,
            recipient: data.name || '',
            phone: formatPhone(data.phone_number || ''),
            email: data.email || '',
            address: data.address?.address_name || '',
            addressDetail: data.address?.address_detail || '',
            region_1depth_name: data.address?.region_1depth_name || '',
            region_2depth_name: data.address?.region_2depth_name || '',
            region_3depth_name: data.address?.region_3depth_name || '',
            region_4depth_name: data.address?.region_4depth_name || '',
            longitude: data.address?.longitude || 0,
            latitude: data.address?.latitude || 0,
          }
          setShippingInfo(updatedInfo)
          updateContext(updatedInfo)
          setIsSameAsDefault(true)
          setIsVerified(true)
        }
      } catch (error) {
        let errorMessage = '회원 정보를 불러오는데 실패했습니다.'
        if (error instanceof Error) {
          errorMessage = error.message
        }
        showToast(errorMessage, 'error', 'warning-2')
      }
    }
  }, [isLogin, isSameAsDefault, updateContext, showToast])

  const formattedTime = `${Math.floor(timeLeft / 60)}:${String(
    timeLeft % 60
  ).padStart(2, '0')}`

  if (!('shippingInfo' in context)) {
    return null
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {isLogin && (
        <ConsentLabel
          content="회원정보와 동일"
          consentStatus={isSameAsDefault}
          size="lg"
          onClick={handleSyncUserInfo}
        />
      )}

      <Section>
        <TitleLabel size="lg" type="required" title="받는 이" />
        <InputField
          type="simple"
          value={shippingInfo.recipient}
          onChange={(e) => handleChange('recipient', e.target.value)}
          placeholder="이지은"
        />
      </Section>

      <Section>
        <TitleLabel size="lg" type="required" title="전화번호" />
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
          title="이메일"
          description="주문 관련 정보를 받을 이메일을 입력해주세요."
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

      {hasNonDropBooks(context.books) && !isPromotion() && (
        <div className="flex flex-col gap-2">
          <Section>
            <TitleLabel
              size="lg"
              type="required"
              title="주소"
              description="스캔 완료 후, 책을 돌려받을 주소를 정확하게 입력해 주세요."
            />
            <div className="flex flex-row gap-2">
              <input
                className="h-12 w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-md bg-blue-secondary px-4 focus:outline-none"
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="주소"
                readOnly
                value={shippingInfo.address || ''}
              />

              <Button
                size="md"
                className="whitespace-nowrap px-6 py-3"
                onClick={() => {
                  openModal(
                    <SearchAddress
                      closeModal={closeModal}
                      onChange={(e) => {
                        handleChange('address', e.target.value)
                      }}
                    />
                  )
                }}
              >
                주소 검색
              </Button>
            </div>
          </Section>
          <Section>
            <InputField
              type="simple"
              value={shippingInfo.addressDetail}
              onChange={(e) => handleChange('addressDetail', e.target.value)}
              placeholder="아파트 동/호수 등 상세 주소"
            />
          </Section>
        </div>
      )}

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
            value={shippingInfo.coupon}
            onChange={(e) => handleChange('coupon', e.target.value)}
            placeholder="쿠폰 코드"
          />
          <Button
            size="md"
            className="whitespace-nowrap px-6 py-3"
            onClick={() => couponMutate()}
          >
            쿠폰 적용
          </Button>
        </div>
      </Section>
    </div>
  )
})

ShippingInfo.displayName = 'ShippingInfo'

export default ShippingInfo
