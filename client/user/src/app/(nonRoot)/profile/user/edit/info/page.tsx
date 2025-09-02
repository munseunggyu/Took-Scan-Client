'use client'
import { useUpdateUserDetail } from '@/api/auth/mutations'
import { getUserDetail } from '@/api/user'
import { DeliveryRequestModal } from '@/app/(nonRoot)/apply/_components/Modal/DeliveryRequest'
import { AddressSection, EmailSection, PhoneSection } from '@/components'
import type { UserDetailFetchRequest } from '@/types/api/user'
import type {
  AddressPayload,
  ShippingInfo as ShippingInfoType,
} from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { useQuery } from '@tanstack/react-query'
import { Button, Loading } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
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

const EditInfoPage = () => {
  const router = useRouter()
  const { showToast } = useToast()
  const { mutateAsync: updateUserDetail } = useUpdateUserDetail()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const [deliveryRequest, setDeliveryRequest] = useState('')
  const isDirectInput = deliveryRequest === '직접 입력'

  const methods = useForm<ShippingInfoType>({
    defaultValues: getInitialFormInfo(),
    mode: 'onChange',
  })

  const addressValue = methods.watch('address')

  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  // 주소 유효성 검사
  const isAddressPartiallyFilled =
    !!addressValue.zone_code ||
    !!addressValue.address_name ||
    !!addressValue.address_detail
  const isAddressFullyFilled =
    !!addressValue.zone_code &&
    !!addressValue.address_name &&
    !!addressValue.address_detail

  const isAddressInvalid = isAddressPartiallyFilled && !isAddressFullyFilled
  const isButtonDisabled = isAddressInvalid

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
        request: userDetail.delivery_request || '',
        coupon: '',
      }
      methods.reset(newShippingInfo)
      setDeliveryRequest(userDetail.delivery_request || '')
    }
  }, [userDetail, methods])

  const handleChange = (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => {
    if (key === 'request') setDeliveryRequest(value as string)
    else methods.setValue(key, value)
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

  const onSubmit = async (data: ShippingInfoType) => {
    if (!userDetail) return

    const requestBody: UserDetailFetchRequest = {
      phone_number: data.phone.replace(/\D/g, ''),
      email: data.email,
      is_receive_email: userDetail.is_receive_email ?? false,
      is_receive_sms: userDetail.is_receive_sms ?? false,
      delivery_request: deliveryRequest,
      gender: userDetail?.gender,
      birth: userDetail?.birth,
    }

    // 주소가 모두 비어있지 않으면 address 포함
    const addr = data.address
    const hasAddress =
      addr?.address_name &&
      addr?.region_1depth_name &&
      addr?.region_2depth_name &&
      addr?.region_3depth_name &&
      addr?.zone_code &&
      addr?.address_detail

    if (hasAddress) {
      requestBody.address = { ...addr }
    }

    try {
      await updateUserDetail(requestBody)
      showToast('기본정보를 수정했어요.')
      // 저장 완료 후 UserPage로 이동
      router.push('/profile/user')
    } catch (e) {}
  }

  const handlePrevPage = () => {
    router.push('/profile/user')
  }

  if (isLoading) return <Loading />

  return (
    <FormProvider {...methods}>
      <div className="flex w-full flex-col bg-white">
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex w-full flex-col"
        >
          <div className="w-full">
            <div className="flex flex-col gap-8 px-6 pt-8">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-sm">
                  <p className="text-gray-400">내정보</p>
                  <span className="text-gray-400">&gt;</span>
                  <p className="text-blue-primary">기본 정보 수정</p>
                </div>
                <h1 className="title1">기본 정보 수정</h1>
                <p className="body1 text-text-alternative">
                  저장 버튼을 눌러야 수정 내용이 적용돼요.
                </p>
              </div>

              <div className="mx-auto flex w-full flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <PhoneSection />
                  <EmailSection isEditable={false} />
                  <AddressSection
                    onChange={(key, value) =>
                      handleChange(key as keyof ShippingInfoType, value)
                    }
                    context={{ books: [] }}
                    onRequestClick={handleDeliveryRequestClick}
                    deliveryRequest={deliveryRequest}
                    isDirectInput={isDirectInput}
                    skipBooksCheck={true}
                    isSameAsDefault={false}
                    onEditClick={() => {}}
                    isEditable={false}
                  />
                </div>
                <div className="flex gap-2 pb-8 lg:justify-center">
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    className="h-[3.375rem] min-w-0 flex-[1_1_0%] rounded-[0.375rem] lg:w-[12.5rem] lg:flex-none"
                    onClick={handlePrevPage}
                  >
                    닫기
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    className="h-[3.375rem] min-w-0 flex-[2_2_0%] rounded-[0.375rem] lg:w-[12.5rem] lg:flex-none"
                    type="submit"
                    disabled={isButtonDisabled}
                  >
                    저장
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </FormProvider>
  )
}

export default EditInfoPage
