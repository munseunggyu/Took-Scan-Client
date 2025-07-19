'use client'
import { usePatchOrderUserInfo, type OrderDetail } from '@/api/orders'
import { InfoField } from '@/components/common/InfoField'
import { fetchKakaoAddress } from '@tookscan/api'
import { AdminButton, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'
import DaumPostcodeEmbed from 'react-daum-postcode'
import { Controller, useForm } from 'react-hook-form'

interface Props {
  orderDetailData: OrderDetail
  orderId: string
  editMode: boolean
}

export const OrderUserInfo = ({
  orderDetailData,
  orderId,
  editMode,
}: Props) => {
  const { mutate: patchOrderUserInfo } = usePatchOrderUserInfo()
  const { openModal, closeModal } = useModal()
  const address = orderDetailData?.user?.address

  const addressString = address
    ? `(${address?.zone_code}) / ${address?.address_name} ${address?.address_detail}`
    : '-'

  const { register, control, setValue, handleSubmit, watch } = useForm({
    values: {
      phone_number: orderDetailData?.user?.phone_number || '',
      email: orderDetailData?.user?.email || '',
      address: orderDetailData?.user?.address || null,
      // delivery_request: orderDetailData?.user?.delivery_request || '',
    },
  })
  const handleSearchAddress = async () => {
    openModal(
      <DaumPostcodeEmbed
        style={{ width: '100%', height: 400 }}
        onComplete={async (data) => {
          const baseAddr = data.roadAddress || data.address
          try {
            const doc = await fetchKakaoAddress(baseAddr)
            if (doc) {
              setValue('address.address_name', doc.address_name, {
                shouldValidate: true,
              })
              setValue('address.region_1depth_name', doc.region_1depth_name)
              setValue('address.region_2depth_name', doc.region_2depth_name)
              setValue('address.region_3depth_name', doc.region_3depth_name)
              setValue('address.region_4depth_name', doc.region_4depth_name)
              setValue('address.zone_code', doc.zone_code, {
                shouldValidate: true,
              })
              setValue('address.address_detail', '')
              setValue('address.longitude', doc.longitude)
              setValue('address.latitude', doc.latitude)
            }
          } catch (e) {
            console.error('카카오 주소 API 실패', e)
          } finally {
            closeModal()
          }
        }}
        autoClose={false}
      />
    )
  }
  const onSubmit = handleSubmit((data) => {
    patchOrderUserInfo({
      orderId,
      payload: {
        receiver_name: orderDetailData?.user?.name,
        phone_number: data.phone_number,
        address: data.address,
        email: data.email,
      },
    })
  })
  if (!address) return null

  return (
    <>
      <InfoField
        title="2. 주문자 정보"
        rows={[
          [
            {
              label: '이름',
              content: orderDetailData?.user?.name,
            },
          ],
          [
            {
              label: '휴대폰 번호',
              content: editMode ? (
                <div className="py-2">
                  <InputField {...register('phone_number')} />
                </div>
              ) : (
                formatPhone(orderDetailData?.user?.phone_number || '')
              ),
            },
            {
              label: '이메일 주소',
              content: editMode ? (
                <InputField {...register('email')} />
              ) : (
                orderDetailData?.user?.email
              ),
            },
          ],
          [
            {
              label: '배송지 주소',
              content: editMode ? (
                <div className="flex-1 space-y-2 py-2">
                  <div className="flex gap-x-2">
                    <Controller
                      control={control}
                      rules={{ required: true }}
                      name="address.zone_code"
                      render={({ field }) => (
                        <InputField
                          {...field}
                          placeholder="우편번호"
                          disabled
                        />
                      )}
                    />

                    <Controller
                      control={control}
                      rules={{ required: true }}
                      name="address.address_name"
                      render={({ field }) => (
                        <InputField
                          {...field}
                          placeholder="주소 입력"
                          disabled
                        />
                      )}
                    />

                    <AdminButton
                      variant="secondary"
                      type="button"
                      size="md"
                      className="min-w-[108px] whitespace-nowrap"
                      onClick={handleSearchAddress}
                    >
                      주소 검색
                    </AdminButton>
                  </div>
                  <Controller
                    control={control}
                    name="address.address_detail"
                    render={({ field }) => (
                      <InputField {...field} placeholder="상세주소 입력" />
                    )}
                  />
                  {/* <div className="flex gap-2">
                  <Controller
                    control={control}
                    name="delivery_request"
                    render={({ field }) => (
                      <Dropdown
                        options={DELIVERY_OPTIONS.map((option) => {
                          return { label: option, value: option }
                        })}
                        className="whitespace-nowrap"
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value)
                          setValue('customDeliveryRequest', '')
                        }}
                      />
                    )}
                  />
                  <Controller
                    name="customDeliveryRequest"
                    control={control}
                    render={({ field }) => (
                      <InputField
                        {...field}
                        className="text-text-normal"
                        placeholder="요청 사항을 입력하세요"
                        disabled={!showCustomInput}
                      />
                    )}
                  />
                </div> */}
                </div>
              ) : (
                addressString
              ),
            },
          ],
        ]}
      />
      <button onClick={onSubmit}>test</button>
    </>
  )
}
