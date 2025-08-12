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

import { updateUserDetail } from '@/api/auth'
import { getUserDetail } from '@/api/user'
import { useOrderMutation } from '@/app/(nonRoot)/apply/_hooks/useOrderMutation'
import type { UserDetailFetchRequest } from '@/types/api/user'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { useQuery } from '@tanstack/react-query'
import { BottomActionBar, Button, ConsentLabel } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { hasNonDropBooks } from '@tookscan/utils'
import { debounce } from 'lodash'
import isEqual from 'lodash/isEqual'
import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { makeOrderRequest } from '../../_hooks/MakeOrderRequest'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { DeliveryRequestModal } from '../Modal/DeliveryRequest'
import { EditInfoModal } from '../Modal/EditInfoModal'
import { TermsAgreementModal } from '../Modal/TermsAgreementModal'
import Section from '../Step/Section'
import { useUserInfoSync } from './hooks/useUserInfoSync'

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
  const router = useRouter()
  const { context, setStep, onedayScan } = useApplyFunnelStore()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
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

  const isInfoChanged = !isSameAsDefault
  const showAddressSection = hasNonDropBooks(context.books)

  const addressZoneCode = shippingInfo.address?.zone_code
  const nextBtnDisabled =
    !isEmailTested ||
    (showAddressSection &&
      (!addressZoneCode || !shippingInfo.address.address_detail))

  const methods = useForm<ShippingInfoType>({
    defaultValues: getInitialFormInfo(),
    mode: 'onChange',
  })
  const { watch } = methods
  const formValues = watch()

  // 4. Query Hooks
  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  const orderMutation = useOrderMutation({
    onSuccess: (response) => {
      if (response.success) {
        goToNextStep()
        router.replace(`/profile/order/${response.data?.order_id}/complete`)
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

  const handleChange = (key: string, value: string | AddressPayload) => {
    setShippingInfo((prev) => {
      const next =
        key === 'address'
          ? { ...prev, address: value as AddressPayload }
          : prev.address && key in prev.address
            ? { ...prev, address: { ...prev.address, [key]: value } }
            : { ...prev, [key]: value }
      updateContextCustom(next)
      return next
    })
    methods.setValue(key as keyof ShippingInfoType, value)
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

  const handleUpdateUserDetail = methods.handleSubmit(async (data) => {
    const requestBody: UserDetailFetchRequest = {
      phone_number: data.phone.replace(/\D/g, ''),
      email: data.email,
      is_receive_email:
        typeof data.is_receive_email === 'boolean'
          ? data.is_receive_email
          : false,
      is_receive_sms:
        typeof data.is_receive_sms === 'boolean' ? data.is_receive_sms : false,
      delivery_request: deliveryRequest,
      gender: userDetail?.gender,
      birth: userDetail?.birth,
    }
    const addr = data.address
    const hasAddress = addr && addr.region_1depth_name && addr.zone_code
    if (hasAddress) {
      requestBody.address = { ...addr }
    }
    await updateUserDetail(requestBody)
  })

  const handleOrder = useCallback(() => {
    const orderRequest = makeOrderRequest({
      books: context.books,
      shippingInfo: hasNonDropBooks(context.books)
        ? {
            ...formValues,
            address: formValues.address,
            request: deliveryRequest,
          }
        : { ...formValues, address: undefined },
      onedayScan: onedayScan,
      couponId: 0,
    })
    orderMutation.mutate(orderRequest)
  }, [context.books, deliveryRequest, formValues, onedayScan, orderMutation])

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
        className="mb-[64px] flex w-full flex-col overflow-y-auto"
      >
        <Section>
          <div className="flex w-full flex-col gap-8">
            <div className="mt-2 space-y-5">
              <ConsentLabel
                content="회원정보와 동일"
                consentStatus={isSameAsDefault}
                size="lg"
                onChange={handleSyncUserInfoToggle}
              />

              <RecipientSection
                key={shippingInfo.recipient}
                userName={shippingInfo.recipient}
              />
            </div>

            <div className="space-y-2">
              <PhoneSection
                value={shippingInfo.phone}
                onChange={(value) => handleChange('phone', value)}
              />
            </div>
            <div className="space-y-2">
              <EmailSection
                value={shippingInfo.email}
                onChange={(value) => handleChange('email', value)}
                onEmailTested={setIsEmailTested}
              />
            </div>
            <AddressSection
              address={shippingInfo.address ?? getEmptyAddress()}
              onChange={handleChange}
              context={context}
              onRequestClick={handleDeliveryRequestClick}
              deliveryRequest={deliveryRequest}
              isDirectInput={deliveryRequest === '직접 입력'}
              isSameAsDefault={isSameAsDefault}
              onEditClick={handleEditClick}
            />

            <BottomActionBar>
              <div className="px-6 py-5">
                <Button
                  size="md"
                  className="h2 rounded-[0.375rem w-full"
                  onClick={handleNext}
                  disabled={nextBtnDisabled}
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
