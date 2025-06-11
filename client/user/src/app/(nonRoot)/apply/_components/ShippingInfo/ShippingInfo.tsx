'use client'

import {
  AddressSection,
  EmailSection,
  PhoneSection,
  RecipientSection,
} from '@/components'
import type {
  AddressPayload,
  ShippingInfo as ShippingInfoType,
} from '@/types/book'
import { useUserSummaries } from '@/api/auth/queries'
import { BottomActionBar, Button } from '@tookscan/components'
import { hasNonDropBooks } from '@tookscan/utils'
import { debounce } from 'lodash'
import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { updateUserDetail } from '@/api/user'
import { useOrderMutation } from '@/app/(nonRoot)/apply/_hooks/useOrderMutation'
import type { UserDetailFetchRequest } from '@/types/api/user'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { ConsentLabel } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { useRouter } from 'next/navigation'
import { makeOrderRequest } from '../../_hooks/MakeOrderRequest'
import { DeliveryRequestModal } from '../Modal/DeliveryRequest'
import { EditInfoModal } from '../Modal/EditInfoModal'
import { TermsAgreementModal } from '../Modal/TermsAgreementModal'
import Section from '../Step/Section'
import { mapToShippingInfo, useUserInfoSync } from './hooks/useUserInfoSync'
import { FormProvider, useForm } from 'react-hook-form'

const getEmptyAddress = (): AddressPayload => ({
  address_name: '',
  address_detail: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  longitude: 0,
  latitude: 0,
  zone_code: '',
})

const getInitialFormInfo = (): ShippingInfoType => ({
  ...INITIAL_SHIPPING_INFO,
  address: getEmptyAddress(),
})

interface ShippingInfoProps {
  goToNextStep: () => void
}

export function ShippingInfo({ goToNextStep }: ShippingInfoProps) {
  const router = useRouter()
  const { context, setStep, onedayScan } = useApplyFunnelStore()
  const [deliveryRequest, setDeliveryRequest] = useState('')
  const [isEmailTested, setIsEmailTested] = useState(false)
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const isInitialMount = useRef(true)

  const methods = useForm<ShippingInfoType>({
    defaultValues: getInitialFormInfo(),
    mode: 'onChange',
  })

  const { watch, setValue } = methods
  const formValues = watch()

  const { data: userSummaries } = useUserSummaries()

  const {
    isSameAsDefault,
    handleSyncUserInfoToggle,
    handleEditClick,
    defaultInfo,
  } = useUserInfoSync(
    formValues,
    (
      key: keyof ShippingInfoType,
      value: ShippingInfoType[keyof ShippingInfoType]
    ) => {
      setValue(key, value, { shouldValidate: true })
    }
  )

  // 초기 마운트 시에만 deliveryRequest 설정
  useEffect(() => {
    if (userSummaries && isInitialMount.current) {
      setDeliveryRequest(userSummaries.delivery_request || '')
      isInitialMount.current = false
    }
  }, [userSummaries])

  const updateContext = useMemo(
    () =>
      debounce((newInfo: ShippingInfoType) => {
        setStep({
          ...context,
          shippingInfo: {
            ...newInfo,
            coupon: newInfo.coupon ?? '',
          },
        })
      }, 300),
    [context, setStep]
  )

  const handleChange = useCallback(
    (key: keyof ShippingInfoType, value: string | AddressPayload) => {
      if (key === 'address') {
        setValue('address', value as AddressPayload, { shouldValidate: true })
        updateContext({ ...formValues, address: value as AddressPayload })
      } else {
        setValue(key, value as string, { shouldValidate: true })
        updateContext({ ...formValues, [key]: value })
      }
    },
    [formValues, setValue, updateContext]
  )

  const handleCheckboxToggle = useCallback(() => {
    handleSyncUserInfoToggle()
  }, [handleSyncUserInfoToggle])

  const handleUpdateUserDetail = useCallback(async () => {
    const hasAddress =
      formValues.address &&
      formValues.address?.region_1depth_name &&
      formValues.address?.region_2depth_name &&
      formValues.address?.region_3depth_name &&
      formValues.address?.zone_code

    const requestBody: UserDetailFetchRequest = {
      phone_number: formValues.phone.replace(/\D/g, ''),
      email: formValues.email,
      is_receive_email:
        typeof formValues.is_receive_email === 'boolean'
          ? formValues.is_receive_email
          : false,
      is_receive_sms:
        typeof formValues.is_receive_sms === 'boolean'
          ? formValues.is_receive_sms
          : false,
      delivery_request: deliveryRequest,
    }

    if (hasAddress) {
      requestBody.address = {
        address_name: formValues.address?.address_name || '',
        address_detail: formValues.address?.address_detail || '',
        region_1depth_name: formValues.address?.region_1depth_name || '',
        region_2depth_name: formValues.address?.region_2depth_name || '',
        region_3depth_name: formValues.address?.region_3depth_name || '',
        region_4depth_name: formValues.address?.region_4depth_name || '',
        longitude: formValues.address?.longitude ?? 0,
        latitude: formValues.address?.latitude ?? 0,
        zone_code: formValues.address?.zone_code || '',
      }
    }

    await updateUserDetail(requestBody)
  }, [formValues, deliveryRequest])

  const handleDeliveryRequest = useCallback((value: string) => {
    setDeliveryRequest(value)
  }, [])

  const handleDeliveryRequestClick = useCallback(() => {
    openSheet(
      <DeliveryRequestModal
        onSelect={handleDeliveryRequest}
        onClose={closeSheet}
        initialValue={deliveryRequest}
      />
    )
  }, [openSheet, closeSheet, handleDeliveryRequest, deliveryRequest])

  const orderMutation = useOrderMutation({
    onSuccess: (response) => {
      if (response.success) {
        goToNextStep()
        router.replace(`/profile/order/${response.data?.order_id}`)
        closeSheet()
      } else {
        alert(
          `주문 실패: ${response.error?.message || '알 수 없는 오류가 발생했습니다.'}`
        )
      }
    },
    onError: (error) => {
      console.error('Order error:', error)
      alert('주문 처리 중 오류가 발생했습니다. 다시 시도해주세요.')
    },
  })

  const handleOrder = useCallback(() => {
    const orderRequest = makeOrderRequest({
      books: context.books,
      shippingInfo: hasNonDropBooks(context.books)
        ? formValues
        : { ...formValues, address: undefined },
      onedayScan: onedayScan,
      couponId: context.couponInfo?.id,
    })
    orderMutation.mutate(orderRequest)
  }, [
    context.books,
    context.couponInfo?.id,
    formValues,
    onedayScan,
    orderMutation,
  ])

  const handleNext = useCallback(() => {
    const isInfoChanged = !isSameAsDefault

    if (isInfoChanged) {
      openSheet(
        <EditInfoModal
          onConfirm={async () => {
            await handleUpdateUserDetail()
            closeSheet()
            openSheet(<TermsAgreementModal onComplete={handleOrder} />)
          }}
          onCancel={() => {
            closeSheet()
            openSheet(<TermsAgreementModal onComplete={handleOrder} />)
          }}
        />
      )
    } else {
      openSheet(<TermsAgreementModal onComplete={handleOrder} />)
    }
  }, [
    isSameAsDefault,
    openSheet,
    closeSheet,
    handleUpdateUserDetail,
    handleOrder,
  ])

  return (
    <FormProvider {...methods}>
      <form
        id="scan-form"
        onSubmit={(e) => {
          e.preventDefault()
          goToNextStep()
        }}
        className="flex w-full flex-col gap-4 p-4"
      >
        <Section>
          <div className="flex w-full flex-col gap-4">
            {/* (1) 수령인 & 회원정보 동일 토글 */}
            <ConsentLabel
              content="회원정보와 동일"
              consentStatus={isSameAsDefault}
              size="lg"
              onChange={handleCheckboxToggle}
            />

            {/* (2) 수령인 & 회원정보 동기화 */}
            <RecipientSection
              shippingInfo={formValues}
              handleChange={handleChange}
            />

            {/* (3) 전화번호 */}
            <PhoneSection />

            {/* (4) 이메일 */}
            <EmailSection onEmailTested={setIsEmailTested} />

            {/* (5) 주소 입력 */}
            <AddressSection
              handleChange={handleChange}
              context={context}
              onRequestClick={handleDeliveryRequestClick}
              deliveryRequest={deliveryRequest}
              isDirectInput={deliveryRequest === '직접 입력'}
              isSameAsDefault={isSameAsDefault}
              onEditClick={handleEditClick}
              defaultInfo={defaultInfo}
            />

            {/* 해당 영역에서 버튼 클릭 시 다음 단계로 이동 */}
            <BottomActionBar>
              <Button
                size="md"
                className="h2 w-full rounded-none"
                onClick={handleNext}
                disabled={!isEmailTested}
              >
                다음
              </Button>
            </BottomActionBar>
          </div>
        </Section>
      </form>
    </FormProvider>
  )
}

export default React.memo(ShippingInfo)
