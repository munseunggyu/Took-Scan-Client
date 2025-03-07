'use client'

import Section from '../../../../user/src/app/(nonRoot)/apply/_components/Step/Section'

import {
  Button,
  Confirm,
  InputField,
  SearchAddress,
  TitleLabel,
} from '@tookscan/components'
import { useModal, useToast } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import { getUserDetail, putUserDetail } from '@/api/user'

const formatPhone = (phone: string) => {
  const raw = phone.replace(/\D/g, '')
  if (raw.length === 11) {
    return raw.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
  }
  return raw
}

const formatPartialPhone = (raw: string) => {
  if (!raw) return ''
  if (raw.length <= 3) return raw
  if (raw.length <= 7) return `${raw.slice(0, 3)}-${raw.slice(3)}`
  return `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7)}`
}

const UserDetailModal = () => {
  const [formInfo, setFormInfo] = useState({
    recipient: '',
    id: '',
    phone: '',
    email: '',
    address: '',
    addressDetail: '',
    emailConsent: false,
    smsConsent: false,
  })
  const [initialFormInfo, setInitialFormInfo] = useState({
    recipient: '',
    id: '',
    phone: '',
    email: '',
    address: '',
    addressDetail: '',
    emailConsent: false,
    smsConsent: false,
  })
  const [state, setState] = useState({
    isIdChecked: false,
    isVerified: false,
    verificationCode: '',
    showVerificationInput: false,
    isVerificationValid: false,
    isPhoneValid: false,
    isUpdating: false,
    isSendingAuthCode: false,
    isValidating: false,
    isVerifyingAuth: false,
  })
  const updateState = <K extends keyof typeof state>(
    key: K,
    value: (typeof state)[K]
  ) => {
    setState((prev) => ({ ...prev, [key]: value }))
  }
  const { showToast } = useToast()
  const { openModal, closeModal } = useModal()

  useEffect(() => {
    const fetchUserData = async () => {
      const data = await getUserDetail()
      if (data) {
        const fetchedInfo = {
          recipient: data.name || '',
          seriaId: data.serial_id || '',
          phone: formatPhone(data.phone_number || ''),
          email: data.email || '',
          address: data.address?.address_name || '',
          addressDetail: data.address?.address_detail || '',
        }
        setFormInfo(fetchedInfo)
        setInitialFormInfo(fetchedInfo)
        updateState('isIdChecked', true)
        updateState('isVerified', true)
        updateState(
          'isPhoneValid',
          data.phone_number?.replace(/\D/g, '').length === 11 || false
        )
      }
    }
    fetchUserData()
  }, [])

  const handleInputChange = (key: keyof typeof formInfo, value: string) => {
    setFormInfo((prev) => ({ ...prev, [key]: value }))
    updateState('isUpdating', true)
    if (key === 'id') {
      updateState('isIdChecked', false)
    }
    if (key === 'phone') {
      updateState('isVerified', false)
      updateState('showVerificationInput', false)
    }
  }

  const handleUpdateInfo = async () => {
    if (!state.isIdChecked) {
      showToast('아이디 중복 확인을 해주세요.', 'error', 'warning-2')
      return
    }
    if (!state.isVerified) {
      showToast('휴대폰 인증을 완료해주세요.', 'error', 'warning-2')
      return
    }
    if (!formInfo.email) {
      showToast('이메일을 입력해주세요.', 'error', 'warning-2')
      return
    }
    await putUserDetail({
      phone_number: formInfo.phone.replace(/\D/g, ''),
      email: formInfo.email,
      address: {
        address_name: formInfo.address,
        region_1depth_name: '',
        region_2depth_name: '',
        region_3depth_name: '',
        address_detail: formInfo.addressDetail,
        longitude: 0,
        latitude: 0,
      },
      is_receive_email: formInfo.emailConsent,
      is_receive_sms: formInfo.smsConsent,
    })
    showToast('정보가 업데이트되었습니다.', 'success', 'check')
    updateState('isUpdating', false)
  }

  const hasNonPhoneChanges =
    formInfo.email !== initialFormInfo.email ||
    formInfo.address !== initialFormInfo.address ||
    formInfo.addressDetail !== initialFormInfo.addressDetail ||
    formInfo.emailConsent !== initialFormInfo.emailConsent ||
    formInfo.smsConsent !== initialFormInfo.smsConsent
  const isPhoneChanged = formInfo.phone !== initialFormInfo.phone
  const isChangeButtonEnabled =
    state.isIdChecked &&
    (hasNonPhoneChanges || (isPhoneChanged && state.isVerified))

  return (
    <Confirm title="사용자 수정">
      <div className="mx-auto flex w-full flex-col gap-4">
        <Section>
          <TitleLabel size="lg" type="required" title="이름" />
          <div className="cursor-not-allowed opacity-50">
            <InputField
              type="simple"
              name="recipient"
              value={formInfo.recipient}
              disabled={true}
              onChange={() => {}}
              placeholder="이지은"
            />
          </div>
        </Section>

        <Section>
          <TitleLabel size="lg" type="required" title="전화번호" />
          <div className="flex gap-2">
            <InputField
              type="simple"
              name="phone"
              value={formInfo.phone}
              onChange={(e) => {
                const input = e.target as HTMLInputElement
                let rawValue = input.value.replace(/\D/g, '')
                if (rawValue.length > 11) {
                  rawValue = rawValue.slice(0, 11)
                }
                const formattedValue = formatPartialPhone(rawValue)
                input.value = formattedValue
                handleInputChange('phone', formattedValue)
                if (formattedValue === initialFormInfo.phone) {
                  updateState('isVerified', true)
                } else {
                  updateState('isVerified', false)
                  updateState('showVerificationInput', false)
                }
                updateState('isPhoneValid', rawValue.length === 11)
              }}
              placeholder="010-1234-5678"
            />
          </div>
        </Section>

        <Section>
          <TitleLabel size="lg" type="required" title="이메일" />
          <div className="flex flex-row gap-2">
            <InputField
              type="simple"
              name="email"
              value={formInfo.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="support@tookscan.com"
            />
          </div>
        </Section>
        <Section>
          <TitleLabel size="lg" type="required" title="메모" />
          <div className="cursor-not-allowed opacity-50">
            <InputField
              type="simple"
              name="id"
              value={formInfo.id}
              disabled={true}
              onChange={() => {}}
              placeholder="메모"
            />
          </div>
        </Section>
        <div className="flex flex-col gap-2">
          <Section>
            <TitleLabel size="lg" type="required" title="주소" />
            <div className="flex flex-row gap-2">
              <input
                name="address"
                className="h-12 w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-md bg-blue-secondary px-4 focus:outline-none"
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="주소입력"
                readOnly={true}
                value={formInfo.address}
              />
              <Button
                size="md"
                className="whitespace-nowrap px-6 py-3"
                onClick={() =>
                  openModal(
                    <SearchAddress
                      closeModal={closeModal}
                      onChange={(e) => {
                        const addressInput =
                          document.querySelector<HTMLInputElement>(
                            'input[name="address"]'
                          )
                        if (addressInput) {
                          addressInput.value = e.target.value
                        }
                        handleInputChange('address', e.target.value)
                      }}
                    />
                  )
                }
              >
                주소 검색
              </Button>
            </div>
          </Section>
          <Section>
            <InputField
              type="simple"
              name="addressDetail"
              value={formInfo.addressDetail}
              onChange={(e) =>
                handleInputChange('addressDetail', e.target.value)
              }
              placeholder="상세주소를 입력해주세요."
            />
            <div className="flex w-full gap-3">
              <Button
                className="flex-1"
                variant="disabled"
                size="md"
                onClick={closeModal}
              >
                닫기
              </Button>
              <Button
                className="flex-1"
                variant="primary"
                size="md"
                onClick={putUserDetail}
              >
                저장
              </Button>
            </div>
          </Section>
        </div>
      </div>
    </Confirm>
  )
}

export default UserDetailModal
