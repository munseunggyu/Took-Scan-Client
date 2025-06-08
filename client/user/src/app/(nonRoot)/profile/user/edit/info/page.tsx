'use client'
import { updateUserDetail } from '@/api'
import { getUserDetail } from '@/api/user'
import { DeliveryRequestModal } from '@/app/(nonRoot)/apply/_components/Modal/DeliveryRequest'
import { AddressSection, EmailSection, PhoneSection } from '@/components'
import StepSection from '@/components/StepSection'
import type { UserDetailFetchRequest } from '@/types/api/user'
import type {
  AddressPayload,
  ShippingInfo as ShippingInfoType,
} from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FormProvider, useForm, useFormContext } from 'react-hook-form'
import { usePhoneVerification } from '@/app/(nonRoot)/apply/_components/ShippingInfo/hooks/usePhoneVerification'
import { formatPhone } from '@tookscan/utils'
import clsx from 'clsx'
import { PhoneLimitModal } from '@/app/(nonRoot)/apply/_components/Modal/PhoneLimitModal'
import { PhoenLimitWarningModal } from '@/app/(nonRoot)/apply/_components/Modal/PhoenLimitWarningModal'
import { TitleLabel, InputField } from '@tookscan/components'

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
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(() => {
    return INITIAL_SHIPPING_INFO
  })

  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  const [isDirectInput, setIsDirectInput] = useState(false)
  const [deliveryRequest, setDeliveryRequest] = useState('')

  const methods = useForm<ShippingInfoType>({
    defaultValues: getInitialFormInfo(),
    mode: 'onChange',
  })

  // 유저 정보 받아오면 form 초기화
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

      const newShippingInfo = {
        ...INITIAL_SHIPPING_INFO,
        phone: userDetail.phone_number || '',
        email: userDetail.email || '',
        recipient: userDetail.name || '',
        address,
      }
      setShippingInfo(newShippingInfo)
      methods.reset(newShippingInfo)
      setDeliveryRequest(userDetail.delivery_request || '')
    }
  }, [userDetail, methods])

  const handleChange = (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => {
    if (key === 'address') {
      setShippingInfo((prev) => ({ ...prev, address: value as AddressPayload }))
    } else {
      setShippingInfo((prev) => ({ ...prev, [key]: value }))
    }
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

  const onSubmit = async (data: ShippingInfoType) => {
    if (!userDetail) return

    const requestBody: UserDetailFetchRequest = {
      phone_number: data.phone.replace(/\D/g, ''),
      email: data.email,
      is_receive_email: userDetail.is_receive_email ?? false,
      is_receive_sms: userDetail.is_receive_sms ?? false,
      delivery_request: deliveryRequest,
    }

    // 주소가 모두 비어있지 않으면 address 포함
    const addr = data.address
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
      showToast('기본정보를 수정했어요.')
    } catch (e) {}
  }

  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  if (isLoading) return <div>로딩중...</div>

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="flex h-[100vh] w-full flex-col bg-white">
          <div className="flex flex-col px-6 pt-8">
            <div className="mx-auto flex w-full flex-col gap-8">
              <StepSection
                stepData={stepData}
                handlePrevPage={handlePrevPage}
              />
              <div className="flex flex-col gap-4">
                <PhoneSection />
                <EmailSection />
                <AddressSection
                  onRequestClick={handleDeliveryRequestClick}
                  deliveryRequest={deliveryRequest}
                  isDirectInput={isDirectInput}
                  skipBooksCheck={true}
                />
              </div>
            </div>
          </div>
          <div className="flex h-[100vh] w-full items-end gap-2 px-6 py-5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              className="h-[3.375rem] min-w-0 flex-[1_1_0%] rounded-[0.375rem]"
              onClick={handlePrevPage}
            >
              닫기
            </Button>
            <Button
              variant="primary"
              size="md"
              className="h-[3.375rem] min-w-0 flex-[2_2_0%] rounded-[0.375rem]"
              type="submit"
            >
              저장
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}

export default EditInfoPage
