'use client'

import type { ShippingInfo as ShippingInfoType } from '@/app/(nonRoot)/apply/_types/apply'
import {
  AddressSection,
  EmailSection,
  PhoneSection,
  RecipientSection,
} from '@/components'
import { useQuery } from '@tanstack/react-query'
import { BottomActionBar, Button } from '@tookscan/components'
import { debounce } from 'lodash'
import React, { useEffect, useMemo, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

import { getUserSummaries } from '@/api'
import { updateUserDetail } from '@/api/user'
import { ConsentLabel } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { DeliveryRequestModal } from '../Modal/DeliveryRequest'
import { EditInfoModal } from '../Modal/EditInfoModal'
import { TermsAgreementModal } from '../Modal/TermsAgreementModal'
import Section from '../Step/Section'
import { mapToShippingInfo, useUserInfoSync } from './hooks/useUserInfoSync'
import { INITIAL_SHIPPING_INFO } from './utils/constants'

interface ShippingInfoProps {
  goToNextStep: () => void
}

export function ShippingInfo({ goToNextStep }: ShippingInfoProps) {
  const { context, setStep } = useApplyFunnelStore()
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(
    context.shippingInfo ?? INITIAL_SHIPPING_INFO
  )
  const [deliveryRequest, setDeliveryRequest] = useState('')

  const { data } = useQuery({
    queryKey: ['userSummaries'],
    queryFn: getUserSummaries,
    select: (data) => (data ? mapToShippingInfo(data) : INITIAL_SHIPPING_INFO),
  })

  useEffect(() => {
    if (data) {
      setShippingInfo(data)
    }
  }, [data])

  const { isSameAsDefault, handleSyncUserInfoToggle, handleEditClick } =
    useUserInfoSync(shippingInfo, setShippingInfo)

  const updateContext = useMemo(
    () =>
      debounce((newInfo: ShippingInfoType) => {
        setStep({
          ...context,
          shippingInfo: newInfo,
        })
      }, 300),
    [context, setStep]
  )

  const [isEmailTested, setIsEmailTested] = useState(false)
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const isInfoChanged = !isSameAsDefault

  const handleChange = (key: keyof ShippingInfoType, value: string) => {
    const updated = { ...shippingInfo, [key]: value }
    setShippingInfo(updated)
    updateContext(updated)
  }

  const handleCheckboxToggle = () => {
    handleSyncUserInfoToggle()
  }

  async function handleUpdateUserDetail() {
    await updateUserDetail({
      phone_number: shippingInfo.phone.replace(/\D/g, ''),
      email: shippingInfo.email,
      address: {
        address_name: shippingInfo.address,
        address_detail: shippingInfo.addressDetail,
        region_1depth_name: shippingInfo.region_1depth_name,
        region_2depth_name: shippingInfo.region_2depth_name,
        region_3depth_name: shippingInfo.region_3depth_name,
        region_4depth_name: shippingInfo.region_4depth_name,
        longitude: shippingInfo.longitude,
        latitude: shippingInfo.latitude,
      },
      is_receive_email:
        typeof shippingInfo.is_receive_email === 'boolean'
          ? shippingInfo.is_receive_email
          : false,
      is_receive_sms:
        typeof shippingInfo.is_receive_sms === 'boolean'
          ? shippingInfo.is_receive_sms
          : false,
    })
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

  const handleNext = () => {
    if (isInfoChanged) {
      openSheet(
        <EditInfoModal
          onConfirm={async () => {
            await handleUpdateUserDetail()
            closeSheet()
            openSheet(<TermsAgreementModal onComplete={goToNextStep} />)
          }}
          onCancel={() => {
            closeSheet()
            openSheet(<TermsAgreementModal onComplete={goToNextStep} />)
          }}
        />
      )
    } else {
      openSheet(<TermsAgreementModal onComplete={goToNextStep} />)
    }
  }

  return (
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
            onClick={handleCheckboxToggle}
          />

          {/* (2) 수령인 & 회원정보 동기화 */}
          <RecipientSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
          />

          {/* (3) 전화번호 */}
          <PhoneSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            isSameAsDefault={isSameAsDefault}
            onEditClick={handleEditClick}
          />

          {/* (4) 이메일 */}
          <EmailSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            isSameAsDefault={isSameAsDefault}
            onEditClick={handleEditClick}
            isFirstOrder={true}
            onEmailTested={setIsEmailTested}
          />

          {/* (5) 주소 입력 */}
          <AddressSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            isSameAsDefault={isSameAsDefault}
            onEditClick={handleEditClick}
            context={context}
            onRequestClick={handleDeliveryRequestClick}
            deliveryRequest={deliveryRequest}
          />

          {/* 해당 영역에서 버튼 클릭 시 다음 단계로 이동 */}
          <BottomActionBar>
            <Button
              size="md"
              className="w-full rounded-none font-semibold"
              onClick={handleNext}
              disabled={!isEmailTested}
            >
              다음
            </Button>
          </BottomActionBar>
        </div>
      </Section>
    </form>
  )
}

export default React.memo(ShippingInfo)
