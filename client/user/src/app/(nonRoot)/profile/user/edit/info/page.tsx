'use client'
import { updateUserDetail } from '@/api'
import { getUserDetail } from '@/api/user'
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
import { useToast } from '@tookscan/hooks'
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
  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  const [formInfo, setFormInfo] =
    useState<ShippingInfoType>(getInitialFormInfo())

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

  const handleUpdate = async () => {
    if (!userDetail) return

    const requestBody: UserDetailFetchRequest = {
      phone_number: formInfo.phone.replace(/\D/g, ''),
      email: formInfo.email,
      is_receive_email: userDetail.is_receive_email ?? false,
      is_receive_sms: userDetail.is_receive_sms ?? false,
    }

    const addr = formInfo.address
    const hasAddress =
      addr &&
      addr.address_name &&
      addr.region_1depth_name &&
      addr.region_2depth_name &&
      addr.region_3depth_name &&
      addr.zone_code

    const addressChanged =
      JSON.stringify(formInfo.address) !==
      JSON.stringify({
        address_name: userDetail.address?.address_name || '',
        address_detail: userDetail.address?.address_detail || '',
        region_1depth_name: userDetail.address?.region_1depth_name || '',
        region_2depth_name: userDetail.address?.region_2depth_name || '',
        region_3depth_name: userDetail.address?.region_3depth_name || '',
        region_4depth_name: userDetail.address?.region_4depth_name || '',
        longitude: userDetail.address?.longitude ?? 0,
        latitude: userDetail.address?.latitude ?? 0,
        zone_code: userDetail.address?.zone_code || '',
      })

    if (hasAddress && addressChanged) {
      requestBody.address = { ...addr }
    }

    try {
      await updateUserDetail(requestBody)
      showToast('정보가 업데이트되었습니다.', 'success', 'check')
    } catch (e) {
      showToast('업데이트 실패', 'error', 'warning-2')
    }
  }

  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  if (isLoading) return <div>로딩중...</div>

  return (
    <div className="mx-auto flex w-full flex-col gap-4 bg-white">
      <StepSection stepData={stepData} handlePrevPage={handlePrevPage} />
      <div className="flex flex-col gap-4 px-4">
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
          onRequestClick={() => {}}
          context={{ books: [] }}
          deliveryRequest=""
          isDirectInput={false}
          defaultInfo={formInfo}
          skipBooksCheck={true}
          hideEditButton={true}
        />
      </div>
      <div className="flex">
        <Button
          type="button"
          variant="blue_shadow"
          size="md"
          className="mt-[100px] h-[60px] w-1/3 rounded-none"
          onClick={handlePrevPage}
        >
          닫기
        </Button>
        <Button
          type="button"
          variant="primary"
          size="md"
          className="mt-[100px] h-[60px] w-full rounded-none"
          onClick={handleUpdate}
        >
          저장
        </Button>
      </div>
    </div>
  )
}

export default EditInfoPage
