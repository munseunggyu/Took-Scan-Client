'use client'
import { updateUserDetail } from '@/api'
import { getUserDetail } from '@/api/user'
import { DeliveryRequestModal } from '@/app/(nonRoot)/apply/_components/Modal/DeliveryRequest'
import { AddressSection, EmailSection, PhoneSection } from '@/components'
import StepSection from '@/components/SetpSection'
import type { UserDetailFetchRequest } from '@/types/api/user'
import type {
  AddressPayload,
  ShippingInfo as ShippingInfoType,
} from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const stepData = {
  step1: {
    title: '기본 정보 수정',
    description: `저장 버튼을 눌러야 수정한 내용이 반영돼요.`,
  },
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

const EditInfoPage = () => {
  const router = useRouter()
  const { showToast } = useToast()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  const [formInfo, setFormInfo] =
    useState<ShippingInfoType>(getInitialFormInfo())
  const [deliveryRequest, setDeliveryRequest] = useState('')
  const [isDirectInput, setIsDirectInput] = useState(false)

  useEffect(() => {
    if (userDetail) {
      const address = userDetail.address
        ? {
            address_name: userDetail.address.address_name || '',
            address_detail: userDetail.address.address_detail || '',
            region_1depth_name: userDetail.address.region_1depth_name || '',
            region_2depth_name: userDetail.address.region_2depth_name || '',
            region_3depth_name: userDetail.address.region_3depth_name || '',
            region_4depth_name: userDetail.address.region_4depth_name || '',
            longitude: userDetail.address.longitude ?? 0,
            latitude: userDetail.address.latitude ?? 0,
            zone_code: userDetail.address.zone_code || '',
          }
        : getEmptyAddress()

      setFormInfo({
        ...INITIAL_SHIPPING_INFO,
        phone: userDetail.phone_number || '',
        email: userDetail.email || '',
        address,
      })
      setDeliveryRequest(userDetail.delivery_request || '')
    }
  }, [userDetail])

  const handleChange = (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => {
    setFormInfo((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleDeliveryRequest = (request: string) => {
    setDeliveryRequest(request)
    setIsDirectInput(false)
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

  const mergeAddressField = (field: keyof AddressPayload) =>
    String(formInfo.address?.[field] || userDetail?.address?.[field] || '')

  const mergedInfo = {
    phone: formInfo.phone || userDetail?.phone_number || '',
    email: formInfo.email || userDetail?.email || '',
    address: {
      address_name: mergeAddressField('address_name'),
      address_detail: mergeAddressField('address_detail'),
      region_1depth_name: mergeAddressField('region_1depth_name'),
      region_2depth_name: mergeAddressField('region_2depth_name'),
      region_3depth_name: mergeAddressField('region_3depth_name'),
      region_4depth_name: mergeAddressField('region_4depth_name'),
      longitude:
        formInfo.address?.longitude ?? userDetail?.address?.longitude ?? 0,
      latitude:
        formInfo.address?.latitude ?? userDetail?.address?.latitude ?? 0,
      zone_code: mergeAddressField('zone_code'),
    },
  }

  const handleUpdate = async () => {
    if (!userDetail) return

    const requestBody: UserDetailFetchRequest = {
      phone_number: mergedInfo.phone.replace(/\D/g, ''),
      email: mergedInfo.email,
      is_receive_email: userDetail.is_receive_email ?? false,
      is_receive_sms: userDetail.is_receive_sms ?? false,
      delivery_request: deliveryRequest,
    }

    // 주소가 모두 비어있지 않으면 address 포함
    const addr = mergedInfo.address
    const hasAddress =
      addr?.address_name &&
      addr?.region_1depth_name &&
      addr?.region_2depth_name &&
      addr?.region_3depth_name &&
      addr?.zone_code

    if (hasAddress) {
      requestBody.address = { ...addr }
    }

    try {
      await updateUserDetail(requestBody)
      showToast('정보가 업데이트되었습니다.', 'default', 'check', 'mobile')
    } catch (e) {
      showToast('업데이트 실패', 'default', 'warning-2', 'mobile')
    }
  }

  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  if (isLoading) return <div>로딩중...</div>

  return (
    <div>
      <div className="flex h-full w-full flex-col bg-white px-6 pt-8">
        <div className="mx-auto flex w-full flex-col gap-8">
          <StepSection stepData={stepData} handlePrevPage={handlePrevPage} />
          <div className="flex flex-col gap-4">
            <PhoneSection
              shippingInfo={formInfo}
              handleChange={handleChange}
              isSameAsDefault={false}
              onEditClick={() => {}}
            />
            <EmailSection
              shippingInfo={formInfo}
              handleChange={handleChange}
              isSameAsDefault={false}
              onEditClick={() => {}}
              onEmailTested={() => {}}
              defaultInfo={formInfo}
              hideEditButton={true}
            />
            <AddressSection
              shippingInfo={formInfo}
              handleChange={handleChange}
              isSameAsDefault={false}
              onEditClick={() => {}}
              onRequestClick={handleDeliveryRequestClick}
              context={{ books: [] }}
              deliveryRequest={deliveryRequest}
              isDirectInput={isDirectInput}
              defaultInfo={formInfo}
              skipBooksCheck={true}
              hideEditButton={true}
            />
          </div>
        </div>
      </div>

      <div className="flex w-full">
        <Button
          type="button"
          variant="blue_shadow"
          size="md"
          className="mt-[100px] h-[60px] min-w-0 flex-[1_1_0%] rounded-none"
          onClick={handlePrevPage}
        >
          닫기
        </Button>
        <Button
          type="button"
          variant="primary"
          size="md"
          className="mt-[100px] h-[60px] min-w-0 flex-[2_2_0%] rounded-none"
          onClick={handleUpdate}
        >
          저장
        </Button>
      </div>
    </div>
  )
}

export default EditInfoPage
