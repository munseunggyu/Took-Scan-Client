'use client'

import {
  Button,
  Confirm,
  SearchAddress,
  TitleLabel,
} from '@tookscan/components'
import { useEffect, useState } from 'react'

import type { DetailUser } from '@/api/user'
import { getUserDetail, putUserDetail } from '@/api/user'
import { useModal } from '@tookscan/hooks'

const formatPartialPhone = (raw: string) => {
  if (!raw) return ''
  const digits = raw.replace(/\D/g, '')
  if (digits.length <= 3) return digits
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`
}

interface UserDetailModalProps {
  userId: string
  onClose: () => void
  onSuccess: () => void
}

const UserDetailModal = ({
  userId,
  onClose,
  onSuccess,
}: UserDetailModalProps) => {
  const [userData, setUserData] = useState<DetailUser | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [memo, setMemo] = useState('')
  const [addressName, setAddressName] = useState('')
  const [addressDetail, setAddressDetail] = useState('')
  const { openModal, closeModal } = useModal()

  // 최초 마운트 시 사용자 상세 정보 가져오기
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true)
        const detail = await getUserDetail(userId)
        console.log('아이디', userId)
        if (detail) {
          setUserData(detail)
          // 기본 값 세팅
          setName(detail.name ?? '')
          setPhone(detail.phone_number ?? '')
          setEmail(detail.email ?? '')
          setMemo(detail.memo ?? '')
          setAddressName(detail.address?.address_name ?? '')
          setAddressDetail(detail.address?.address_detail ?? '')
        }
      } catch (error) {
        console.error('Error fetching user detail:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [userId])

  const handleChangePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyNumber = e.target.value.replace(/\D/g, '')
    if (onlyNumber.length > 11) {
      return
    }
    setPhone(formatPartialPhone(onlyNumber))
  }

  const handleSubmit = async () => {
    if (!userData) return

    try {
      await putUserDetail(userId, {
        ...userData,

        name,
        phone_number: phone,
        email,
        memo,
        address: {
          ...userData.address,
          ...(addressName && { address_name: addressName }),
          ...(userData.address?.region_1depth_name && {
            region_1depth_name: userData.address.region_1depth_name,
          }),
          ...(userData.address?.region_2depth_name && {
            region_2depth_name: userData.address.region_2depth_name,
          }),
          ...(userData.address?.region_3depth_name && {
            region_3depth_name: userData.address.region_3depth_name,
          }),
          ...(userData.address?.region_4depth_name && {
            region_4depth_name: userData.address.region_4depth_name,
          }),
          ...(addressDetail && { address_detail: addressDetail }),
        },
      })

      onSuccess()
      onClose()
      window.alert('수정이 완료되었습니다.')
    } catch (error) {
      console.error('Error updating user:', error)
    }
  }

  if (loading) {
    return (
      <Confirm title="사용자 수정">
        <div className="p-4">로딩 중...</div>
      </Confirm>
    )
  }

  if (!userData) {
    return (
      <Confirm title="사용자 수정">
        <div className="p-4">사용자 정보를 불러오지 못했습니다.</div>
        <div className="flex w-full">
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={onClose}
          >
            닫기
          </Button>
        </div>
      </Confirm>
    )
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[40rem] rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-center border-b px-4 py-6">
          <h2 className="text-lg font-semibold">사용자 수정</h2>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-4 py-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" title="아이디" type="disabled" />
              <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
                <input
                  disabled
                  type="text"
                  className="w-full border-none bg-transparent text-gray-400 focus:outline-none"
                  value={userData.serialId}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" type="required" title="이름" />
              <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
                <input
                  type="text"
                  className="w-full border-none bg-transparent focus:outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" type="required" title="전화번호" />
              <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
                <input
                  type="text"
                  className="w-full border-none bg-transparent focus:outline-none"
                  value={phone}
                  onChange={handleChangePhone}
                  placeholder="010-1234-5678"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" type="required" title="이메일" />
              <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
                <input
                  type="text"
                  className="w-full border-none bg-transparent focus:outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@domain.com"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" title="메모" type="disabled" />
              <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
                <input
                  type="text"
                  className="w-full border-none bg-transparent focus:outline-none"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="특이사항 등을 입력해주세요."
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" type="required" title="주소" />
              <div className="flex w-full items-center justify-between gap-2 rounded-md bg-blue-secondary p-4">
                <input
                  type="text"
                  className="flex-1 border-none bg-transparent focus:outline-none"
                  value={addressName}
                  placeholder="주소입력"
                  readOnly
                />
                <Button
                  size="md"
                  className="whitespace-nowrap px-4 py-2"
                  onClick={() =>
                    openModal(
                      <SearchAddress
                        closeModal={closeModal}
                        onChange={(e) => {
                          const addressInput =
                            document.querySelector<HTMLInputElement>(
                              'input[name="address"]',
                            )
                          if (addressInput) {
                            addressInput.value = e.target.value
                          }
                        }}
                      />,
                    )
                  }
                >
                  주소 검색
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel size="lg" title="상세주소" type="disabled" />
              <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
                <input
                  type="text"
                  className="w-full border-none bg-transparent focus:outline-none"
                  value={addressDetail}
                  onChange={(e) => setAddressDetail(e.target.value)}
                  placeholder="상세주소를 입력해주세요."
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full gap-3 border-t p-4">
          <Button
            className="flex-1"
            variant="secondary"
            size="md"
            onClick={onClose}
          >
            취소
          </Button>
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={handleSubmit}
          >
            수정 완료
          </Button>
        </div>
      </div>
    </div>
  )
}

export default UserDetailModal
