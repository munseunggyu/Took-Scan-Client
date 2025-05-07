'use client'

import type { ShippingInfo as ShippingInfoType } from '@/app/(nonRoot)/apply/_types/apply'
import {
  AddressSection,
  EmailSection,
  PhoneSection,
  RecipientSection,
} from '@/components'
import { BottomActionBar, Button } from '@tookscan/components'
import { debounce } from 'lodash'
import React, { useMemo, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

import { updateUserDetail } from '@/api/user'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { EditInfoModal } from '../Modal/EditInfoModal'
import { TermsAgreementModal } from '../Modal/TermsAgreementModal'
import Section from '../Step/Section'
import { useUserInfoSync } from './hooks/useUserInfoSync'
import { INITIAL_SHIPPING_INFO } from './utils/constants'

interface ShippingInfoProps {
  goToNextStep: () => void
}

export function ShippingInfo({ goToNextStep }: ShippingInfoProps) {
  // Zustand 스토어에서 shippingInfo와 업데이트 함수 가져오기
  const { context, setStep } = useApplyFunnelStore()
  // store에 shippingInfo가 없는 경우 INITIAL_SHIPPING_INFO로 local state 초기화
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(
    context.shippingInfo ?? INITIAL_SHIPPING_INFO
  )

  // "회원정보와 동일" 로직
  const { isSameAsDefault, handleSyncUserInfoToggle } = useUserInfoSync(
    shippingInfo,
    setShippingInfo
  )

  // debounced 방식으로 shippingInfo 업데이트를 store에 반영
  const updateContext = useMemo(
    () =>
      debounce((newInfo: ShippingInfoType) => {
        goToNextStep()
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

  // 인풋 변경 핸들러: local state와 store 동기화
  const handleChange = (key: keyof ShippingInfoType, value: string) => {
    const updated = { ...shippingInfo, [key]: value }
    setShippingInfo(updated)
    updateContext(updated)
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
          {/* (1) 수령인 & 회원정보 동기화 */}
          <RecipientSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            isSameAsDefault={isSameAsDefault}
            onToggleSameAsDefault={handleSyncUserInfoToggle}
          />

          {/* (2) 전화번호 */}
          <PhoneSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            isSameAsDefault={isSameAsDefault}
            onToggleSameAsDefault={handleSyncUserInfoToggle}
          />

          {/* (3) 이메일 */}
          <EmailSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            isFirstOrder={true}
            onEmailTested={setIsEmailTested}
            isSameAsDefault={isSameAsDefault}
            onToggleSameAsDefault={handleSyncUserInfoToggle}
          />

          {/* (4) 주소 입력 */}
          <AddressSection
            shippingInfo={shippingInfo}
            handleChange={handleChange}
            context={context}
            isSameAsDefault={isSameAsDefault}
            onToggleSameAsDefault={handleSyncUserInfoToggle}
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
