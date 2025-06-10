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
import { BottomActionBar, Button } from '@tookscan/components'
import { hasNonDropBooks } from '@tookscan/utils'
import { debounce } from 'lodash'
import React, { useEffect, useMemo, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

import { useUserSummaries } from '@/api/auth/queries'
import { updateUserDetail } from '@/api/user'
import { useOrderMutation } from '@/app/(nonRoot)/apply/_hooks/useOrderMutation'
import type { UserDetailFetchRequest } from '@/types/api/user'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { ConsentLabel } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { useRouter } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'
import { makeOrderRequest } from '../../_hooks/MakeOrderRequest'
import { DeliveryRequestModal } from '../Modal/DeliveryRequest'
import { EditInfoModal } from '../Modal/EditInfoModal'
import { TermsAgreementModal } from '../Modal/TermsAgreementModal'
import { mapToShippingInfo, useUserInfoSync } from './hooks/useUserInfoSync'

interface ShippingInfoProps {
  goToNextStep: () => void
}

export function ShippingInfo({ goToNextStep }: ShippingInfoProps) {
  const router = useRouter()
  const { context, setStep, onedayScan } = useApplyFunnelStore()
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(() => {
    return INITIAL_SHIPPING_INFO
  })
  const [deliveryRequest, setDeliveryRequest] = useState('')

  const { data } = useUserSummaries()
  useEffect(() => {
    if (data) {
      setShippingInfo(mapToShippingInfo(data))
    } else {
      setShippingInfo(INITIAL_SHIPPING_INFO)
    }
  }, [data])

  const { isSameAsDefault, handleSyncUserInfoToggle } = useUserInfoSync(
    shippingInfo,
    setShippingInfo
  )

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

  const [isEmailTested, setIsEmailTested] = useState(false)
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const isInfoChanged = !isSameAsDefault

  const handleChange = (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => {
    if (key === 'address') {
      setShippingInfo((prev) => ({ ...prev, address: value as AddressPayload }))
      updateContext({ ...shippingInfo, address: value as AddressPayload })
    } else {
      setShippingInfo((prev) => ({ ...prev, [key]: value }))
      updateContext({ ...shippingInfo, [key]: value })
    }
  }

  const handleCheckboxToggle = () => {
    handleSyncUserInfoToggle()
  }

  async function handleUpdateUserDetail() {
    // 주소 필드가 모두 비어있으면 address를 undefined로 처리
    const hasAddress =
      shippingInfo.address &&
      shippingInfo.address?.region_1depth_name &&
      shippingInfo.address?.region_2depth_name &&
      shippingInfo.address?.region_3depth_name &&
      shippingInfo.address?.zone_code

    const requestBody: UserDetailFetchRequest = {
      phone_number: shippingInfo.phone.replace(/\D/g, ''),
      email: shippingInfo.email,
      is_receive_email:
        typeof shippingInfo.is_receive_email === 'boolean'
          ? shippingInfo.is_receive_email
          : false,
      is_receive_sms:
        typeof shippingInfo.is_receive_sms === 'boolean'
          ? shippingInfo.is_receive_sms
          : false,
      delivery_request: deliveryRequest,
    }

    if (hasAddress) {
      requestBody.address = {
        address_name: shippingInfo.address?.address_name || '',
        address_detail: shippingInfo.address?.address_detail || '',
        region_1depth_name: shippingInfo.address?.region_1depth_name || '',
        region_2depth_name: shippingInfo.address?.region_2depth_name || '',
        region_3depth_name: shippingInfo.address?.region_3depth_name || '',
        region_4depth_name: shippingInfo.address?.region_4depth_name || '',
        longitude: shippingInfo.address?.longitude ?? 0,
        latitude: shippingInfo.address?.latitude ?? 0,
        zone_code: shippingInfo.address?.zone_code || '',
      }
    }

    await updateUserDetail(requestBody)
  }

  const handleDeliveryRequest = (value: string) => {
    setDeliveryRequest(value)
  }

  const handleDeliveryRequestClick = () => {
    openSheet(
      <DeliveryRequestModal
        onSelect={handleDeliveryRequest}
        onClose={closeSheet}
        initialValue={deliveryRequest}
      />
    )
  }

  // 컴포넌트 최상위에서 선언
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

  const handleOrder = () => {
    const orderRequest = makeOrderRequest({
      books: context.books,
      shippingInfo: hasNonDropBooks(context.books)
        ? shippingInfo
        : { ...shippingInfo, address: undefined },
      onedayScan: onedayScan,
      couponId: context.couponInfo?.id,
    })
    orderMutation.mutate(orderRequest)
  }

  const handleNext = () => {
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
  }

  const methods = useForm<ShippingInfoType>({
    defaultValues: INITIAL_SHIPPING_INFO,
    mode: 'onChange',
  })

  useEffect(() => {
    if (shippingInfo) {
      methods.reset(shippingInfo)
    }
  }, [shippingInfo, methods])

  return (
    <FormProvider {...methods}>
      <form
        id="scan-form"
        onSubmit={(e) => {
          e.preventDefault()
          goToNextStep()
        }}
        className="mb-[48px] flex w-full flex-col gap-4"
      >
        <div className="flex w-full flex-col gap-4">
          {/* (1) 수령인 & 회원정보 동일 토글 */}
          <div className="py-2">
            <ConsentLabel
              content="회원정보와 동일"
              consentStatus={isSameAsDefault}
              size="lg"
              onChange={handleCheckboxToggle}
            />
          </div>

          <div className="space-y-8 py-3">
            {/* (2) 수령인 & 회원정보 동기화 */}
            <RecipientSection
              shippingInfo={shippingInfo}
              handleChange={handleChange}
            />

            {/* (3) 전화번호 */}
            <div className="space-y-2">
              <PhoneSection />
            </div>

            {/* (4) 이메일 */}
            <div className="space-y-2">
              <EmailSection onEmailTested={setIsEmailTested} />
            </div>

            {/* (5) 주소 입력 */}
            <AddressSection
              handleChange={handleChange}
              context={context}
              onRequestClick={handleDeliveryRequestClick}
              deliveryRequest={deliveryRequest}
              isDirectInput={deliveryRequest === '직접 입력'}
              isSameAsDefault={isSameAsDefault}
              onEditClick={handleSyncUserInfoToggle}
              defaultInfo={shippingInfo}
            />
          </div>

          {/* 해당 영역에서 버튼 클릭 시 다음 단계로 이동 */}
          <BottomActionBar>
            <div className="px-6 py-5">
              <Button
                size="md"
                className="h2 w-full rounded-none"
                onClick={handleNext}
                disabled={!isEmailTested}
              >
                다음
              </Button>
            </div>
          </BottomActionBar>
        </div>
      </form>
    </FormProvider>
  )
}

export default React.memo(ShippingInfo)
