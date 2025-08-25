import { useUpdateUserDetail } from '@/api/auth'
import { useUserDetail } from '@/api/auth/queries'
import { useOrderMutation } from '@/api/order'
import { RecipientSection } from '@/components'
import { useDevice } from '@/components/common/DeviceProvider'
import { BottomActionBar, Button, ConsentLabel } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { OrderAddressSection, OrderEmailSection, OrderPhoneSection } from '.'
import type { ApplyFormData } from '../../_types/apply'
import { EditInfoModal } from '../Modal/EditInfoModal'
import { TermsAgreementModal } from '../Modal/TermsAgreementModal'

interface Props {
  goToNextStep: () => void
}
const initialAddress = {
  address_name: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  zone_code: '',
  longitude: 0,
  latitude: 0,
  address_detail: '', // 기존 상세주소 보존
}

export function OrderUserInfo({ goToNextStep }: Props) {
  const router = useRouter()
  const { showToast } = useToast()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<ApplyFormData>()
  const { isMobile } = useDevice()
  const { data: userDetail, isLoading } = useUserDetail()
  const { mutateAsync: updateUserDetail } = useUpdateUserDetail()
  const { mutateAsync: orderMutation } = useOrderMutation()
  const [isChangedField, setIsChangedField] = useState<{
    phone_number: boolean
    phone_number_changed: boolean // 번호는 변경 이후 다시 수정버튼이 노출되어야함
    email: boolean
    address: boolean
    request: boolean
  }>({
    phone_number: false,
    phone_number_changed: false,
    email: false,
    address: false,
    request: false,
  })
  const isChangedUserInfo = Object.values(isChangedField).some(Boolean)

  const handleChangedField = (
    key: keyof typeof isChangedField,
    value: boolean
  ) => {
    setIsChangedField((prev) => ({ ...prev, [key]: value }))
    if (value) {
      if (key === 'phone_number_changed') return
      // 값 초기화
      if (key === 'address') {
        setValue('delivery_info.address', initialAddress)
      } else {
        setValue(`delivery_info.${key}`, '')
      }
    }
  }

  const phoneFieldName = 'delivery_info.phone_number'
  const emailFieldName = 'delivery_info.email'
  const email = watch(emailFieldName)
  const phone = watch(phoneFieldName)
  const address = watch('delivery_info.address')
  const request = watch('delivery_info.request')
  const allBooks = watch('books')
  const totalBooks = watch('totalBooks')
  const books = allBooks.slice(0, totalBooks).filter((book) => book.isChecked)
  const onedayScan = watch('is_one_day_scan')
  const coupon = watch('coupon')
  const isAllDropBooks = books.every(
    (book) => book.isChecked && book.restoreOption === 'DISCARD'
  )

  const syncOriginUserInfo = () => {
    setValue(phoneFieldName, formatPhone(userDetail?.phone_number || ''))
    setValue(emailFieldName, userDetail?.email || '')
    if (!isAllDropBooks && userDetail?.address) {
      setValue('delivery_info.address', userDetail?.address)
      setValue('delivery_info.request', userDetail?.delivery_request || '')
    }
  }
  const resetUserInfo = () => {
    setValue(phoneFieldName, '')
    setValue(emailFieldName, '')
    setValue('delivery_info.address', initialAddress)
    setValue('delivery_info.request', '')
  }
  const consentStatus = () => {
    // 처음 가입으로 이메일이 없을 때
    if (!userDetail?.email) {
      return isChangedField.phone_number
    }
    if (!userDetail?.address) {
      return isChangedField.email || isChangedField.phone_number
    }
    return isChangedUserInfo
  }

  const handleConsentStatusChange = () => {
    const toggledValue = !consentStatus()
    if (toggledValue) {
      resetUserInfo()
      setIsChangedField({
        phone_number: true,
        phone_number_changed: true,
        email: true,
        address: true,
        request: true,
      })
    } else {
      syncOriginUserInfo()
      setIsChangedField({
        phone_number: false,
        phone_number_changed: false,
        email: !!userDetail?.email ? false : true,
        address: !!userDetail?.address ? false : true,
        request: !!userDetail?.address ? false : true,
      })
    }
  }
  const handleUpdateUserDetail = async () => {
    const requestBody = {
      phone_number: phone.replace(/\D/g, ''),
      email: email,
      is_receive_email: userDetail.is_receive_email,
      is_receive_sms: userDetail.is_receive_sms,
      delivery_request: request,
      address: address,
      gender: userDetail?.gender,
      birth: userDetail?.birth,
    }
    await updateUserDetail(requestBody)
  }
  const handleOrder = async () => {
    const payload = {
      documents: books.map((book) => ({
        name: book.name,
        page_count: book.pages ?? 0,
        recovery_option: book.restoreOption,
        is_ocr_enabled: book.is_ocr_enabled,
      })),
      delivery_info: {
        receiver_name: userDetail?.name || '',
        phone_number: phone.replace(/\D/g, ''),
        email: email,
        request: userDetail?.delivery_request || '',
        address: isAllDropBooks ? undefined : address,
      },
      is_one_day_scan: onedayScan,
      coupon_id: coupon?.id,
    }
    const response = await orderMutation(payload)
    if (response.success) {
      goToNextStep()
      router.replace(`/profile/order/${response.data?.order_id}/complete`)
      closeSheet()
    } else {
      showToast(response.error?.message || '알 수 없는 오류가 발생했습니다.')
    }
  }

  const handleNext = () => {
    if (isChangedUserInfo) {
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

  const submitDisabled =
    !email ||
    !phone ||
    !!errors.delivery_info ||
    (!isAllDropBooks && (!address?.latitude || !address?.address_detail))

  // 유저 정보 초기화
  useEffect(() => {
    if (!userDetail) return
    syncOriginUserInfo()
    if (!userDetail.email) {
      setIsChangedField((prev) => ({
        ...prev,
        email: true,
      }))
    }
    if (!isAllDropBooks && !userDetail.address) {
      setIsChangedField((prev) => ({
        ...prev,
        address: true,
        request: true,
      }))
    }
  }, [userDetail])

  if (isLoading) return

  return (
    <div className="mb-[60px] lg:mb-0">
      <div className="my-2">
        <ConsentLabel
          content="회원정보와 동일"
          consentStatus={!consentStatus()}
          size="lg"
          onChange={handleConsentStatusChange}
        />
      </div>
      <div className="space-y-8 py-3">
        <RecipientSection userName={userDetail?.name || ''} />
        <OrderPhoneSection
          onChange={(value) => {
            setValue(phoneFieldName, value)
          }}
          username={userDetail?.name}
          originPhone={formatPhone(phone)}
          isEditing={isChangedField.phone_number}
          toggleEditing={(value: boolean) => {
            if (value) {
              handleChangedField('phone_number_changed', value)
            }
            handleChangedField('phone_number', value)
          }}
          key={phone}
        />
        <OrderEmailSection
          originEmail={userDetail?.email}
          fieldName={emailFieldName}
          isEditing={isChangedField.email}
          toggleEditing={(value: boolean) => {
            handleChangedField('email', value)
          }}
        />
        {!isAllDropBooks && (
          <OrderAddressSection
            fieldName={'delivery_info.address'}
            isEditing={isChangedField.address}
            toggleEditing={(value: boolean) => {
              handleChangedField('address', value)
              handleChangedField('request', value)
            }}
          />
        )}
      </div>

      {isMobile ? (
        <BottomActionBar>
          <div className="px-6 py-5">
            <Button
              size="md"
              className="h2 rounded-[0.375rem w-full"
              onClick={handleNext}
              disabled={submitDisabled}
              type="button"
            >
              다음
            </Button>
          </div>
        </BottomActionBar>
      ) : (
        <div className="max-auto flex justify-center pt-5">
          <Button
            size="md"
            className="h2 w-full lg:max-w-[200px]"
            onClick={handleNext}
            disabled={submitDisabled}
            type="button"
          >
            다음
          </Button>
        </div>
      )}
    </div>
  )
}
