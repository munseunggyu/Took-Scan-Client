'use client'

import { authKeys, type FindSerialIdRes } from '@/api/auth'
import { useQueryClient } from '@tanstack/react-query'
import { Icon } from '@tookscan/components'
import { useCopy } from '@tookscan/hooks'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export const FoundUserInfo = () => {
  const queryClient = useQueryClient()
  const copy = useCopy()

  const [findData, setFindData] = useState<{
    serial_id: string
    name: string
  }>({
    serial_id: '',
    name: '',
  })

  const copySerialId = () => {
    copy(findData.serial_id, '아이디를 복사했어요!')
  }

  useEffect(() => {
    const cachedData: FindSerialIdRes | undefined = queryClient.getQueryData([
      ...authKeys.findSerialId(),
    ])
    if (!cachedData || !cachedData.success) return
    setFindData(cachedData.data)
  }, [queryClient])
  return (
    <div className="px-6 py-1">
      <div className="h3 mb-4">계정정보</div>
      <div className="space-y-2">
        <div className="bg-black-50 body2 flex gap-2 rounded-md p-3">
          <span className="text-text-alternative min-w-[73px]">이름</span>
          <span>{findData.name}</span>
        </div>
        <div className="bg-black-50 body2 flex gap-2 rounded-md p-3">
          <span className="text-text-alternative min-w-[73px]">아이디</span>
          <div className="flex w-full justify-between">
            <span>{findData.serial_id}</span>
            <button onClick={copySerialId}>
              <Icon
                width={9}
                height={11}
                id="duplicate-2"
                className="text-blue-primary"
              />
            </button>
          </div>
        </div>
        <Link
          href="/auth/password/reset"
          className="btn2 text-blue-primary flex items-center justify-end"
        >
          혹시 비밀번호도 찾으시겠어요?
          <Icon id="arrow" className="-rotate-90" width={12} height={12} />
        </Link>
      </div>
    </div>
  )
}
