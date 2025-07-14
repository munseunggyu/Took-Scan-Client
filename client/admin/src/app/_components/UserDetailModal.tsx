'use client'

import { AdminButton, Icon } from '@tookscan/components'
import { useEffect, useState } from 'react'

import { accountKeys, putUserDetail, useCustomerDetail } from '@/api/account'
import { useQueryClient } from '@tanstack/react-query'

interface Props {
  userId: string
  onClose: () => void
}

const UserDetailModal = ({ userId, onClose }: Props) => {
  const queryClient = useQueryClient()
  const [memo, setMemo] = useState<string | null>('')
  const { data } = useCustomerDetail(userId)

  const userData = data?.data

  const handleSubmit = async () => {
    if (!userData) return

    try {
      await putUserDetail(userId, {
        ...userData,
        memo,
      })

      onClose()
      queryClient.invalidateQueries({ queryKey: accountKeys.all })
    } catch (error) {
      console.error('Error updating user:', error)
    }
  }

  useEffect(() => {
    if (userData) {
      setMemo(userData.memo)
    }
  }, [userData])

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[40rem] overflow-hidden rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>메모 편집</h3>
          <button onClick={onClose}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="w-full p-5">
          <textarea
            className="w-full border p-4"
            rows={20}
            placeholder="메모를 작성해주세요."
            value={memo || undefined}
            onChange={(e) => setMemo(e.target.value)}
          />
        </div>
        <div className="flex justify-center gap-2 py-5">
          <AdminButton variant="secondary" onClick={onClose}>
            취소
          </AdminButton>
          <AdminButton onClick={handleSubmit}>저장</AdminButton>
        </div>
      </div>
    </div>
  )
}

export default UserDetailModal
