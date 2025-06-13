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
import { updateUserDetail, getUserDetail } from '@/api/user'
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
import { useQuery } from '@tanstack/react-query'
import isEqual from 'lodash/isEqual'

function mapUserDetailAddress(
  address?: Partial<AddressPayload>
): AddressPayload {
  return {
    address_name: address?.address_name ?? '',
    address_detail: address?.address_detail ?? '',
    region_1depth_name: address?.region_1depth_name ?? '',
    region_2depth_name: address?.region_2depth_name ?? '',
    region_3depth_name: address?.region_3depth_name ?? '',
    region_4depth_name: address?.region_4depth_name ?? '',
    longitude: address?.longitude ?? 0,
    latitude: address?.latitude ?? 0,
    zone_code: address?.zone_code ?? '',
  }
}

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
  // 1. Router & Store Hooks
  const router = useRouter()
  const { context, setStep, onedayScan } = useApplyFunnelStore()
  const { open: openSheet, close: closeSheet } = useBottomSheet()

  // 2. State Hooks
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(
    () => INITIAL_SHIPPING_INFO
  )
  const [deliveryRequest, setDeliveryRequest] = useState('')
  const [isEmailTested, setIsEmailTested] = useState(false)
  const {
    isSameAsDefault,
    setIsSameAsDefault,
    handleSyncUserInfoToggle,
    handleEditClick,
    defaultInfo,
  } = useUserInfoSync(shippingInfo, setShippingInfo)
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
  const isInfoChanged = !isSameAsDefault

  // 3. Form Hooks
  const methods = useForm<ShippingInfoType>({
    defaultValues: getInitialFormInfo(),
    mode: 'onChange',
  })
  const { watch, setValue, reset } = methods
  const formValues = watch()

  // 4. Query Hooks
  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  // 5. Custom Hooks
  const {
    handleSyncUserInfoToggle: handleSyncUserInfoToggleCustom,
    handleEditClick: handleEditClickCustom,
  } = useUserInfoSync(formValues, setShippingInfo)

  // 6. Mutation Hooks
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

  // 7. Memoized Values
  const updateContextCustom = useMemo(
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

  // 8. Callback Handlers
  const handleChange = (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => {
    setShippingInfo((prev) => {
      const next = { ...prev, [key]: value }
      updateContextCustom(next)
      return next
    })
  }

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
      requestBody.address = mapUserDetailAddress(formValues.address)
    }

    await updateUserDetail(requestBody)
  }, [formValues, deliveryRequest])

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

  // 9. Effects
  useEffect(() => {
    if (userDetail) {
      const address = userDetail.address
        ? mapUserDetailAddress(userDetail.address)
        : getEmptyAddress()

      const newShippingInfo = {
        ...INITIAL_SHIPPING_INFO,
        phone: userDetail.phone_number || '',
        email: userDetail.email || '',
        recipient: userDetail.name || '',
        address,
        request: userDetail.delivery_request || '',
        coupon: '',
      }
      methods.reset(newShippingInfo)
      setDeliveryRequest(userDetail.delivery_request || '')
    }
  }, [userDetail, methods])

  useEffect(() => {
    setIsSameAsDefault(isEqual(shippingInfo, defaultInfo))
  }, [shippingInfo, defaultInfo, setIsSameAsDefault])

  // 10. Loading Guard
  if (isLoading) return <div>로딩중...</div>

  // 11. Render
  return (
    <FormProvider {...methods}>
      <form
        id="scan-form"
        onSubmit={(e) => {
          e.preventDefault()
          goToNextStep()
        }}
        className="flex h-screen w-full flex-col gap-4 overflow-y-auto p-4"
      >
        <Section>
          <div className="flex w-full flex-col gap-4">
            <ConsentLabel
              content="회원정보와 동일"
              consentStatus={isSameAsDefault}
              size="lg"
              onChange={handleSyncUserInfoToggle}
            />

            <RecipientSection
              shippingInfo={shippingInfo}
              handleChange={handleChange}
            />

            <PhoneSection
              value={shippingInfo.phone}
              onChange={(value) => handleChange('phone', value)}
            />

            <EmailSection
              value={shippingInfo.email}
              onChange={(value) => handleChange('email', value)}
              onEmailTested={setIsEmailTested}
            />

            <AddressSection
              address={shippingInfo.address ?? getEmptyAddress()}
              onChange={(key, value) => {
                if (key === 'address') {
                  handleChange('address', value)
                } else {
                  handleChange(
                    'address',
                    mapUserDetailAddress({
                      ...shippingInfo.address,
                      [key]: value,
                    })
                  )
                }
              }}
              context={context}
              onRequestClick={handleDeliveryRequestClick}
              deliveryRequest={deliveryRequest}
              isDirectInput={deliveryRequest === '직접 입력'}
              isSameAsDefault={isSameAsDefault}
              onEditClick={handleEditClick}
              defaultInfo={defaultInfo}
            />

            <BottomActionBar>
              <div className="px-6 py-5">
                <Button
                  size="md"
                  className="h2 rounded-[0.375rem w-full"
                  onClick={handleNext}
                  disabled={!isEmailTested}
                >
                  다음
                </Button>
              </div>
            </BottomActionBar>
          </div>
        </Section>
      </form>
    </FormProvider>
  )
}

export default React.memo(ShippingInfo)
