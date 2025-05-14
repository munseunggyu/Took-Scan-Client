'use client'

import { getGuestOrder, startScan } from '@/api'
import { Error } from '@/components'
import { termsData } from '@/components/Terms'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Accordion, Button } from '@tookscan/components'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

const ScanAgreePage = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const order = searchParams.get('order') || ''
  const name = searchParams.get('name') || ''

  const [toastOpen, setToastOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const [accepted, setAccepted] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['order', order],
    queryFn: () => getGuestOrder(name, order),
  })

  const { mutate: scanMutate } = useMutation({
    mutationKey: ['startScan', order],
    mutationFn: () => startScan(data?.data.id || ''),
    onSuccess: (res) => {
      if (res.success)
        router.push(
          `/apply/scan/progress?order=${order}&name=${name}&id=${data?.data.id}`
        )
    },
    onError: (error) => {
      setToastMessage(error.message || '스캔을 시작할 수 없습니다.')
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
    },
  })

  if (isLoading) return <div></div>

  if (
    (data?.data.order_status !== 'PAYMENT_COMPLETED' || !data.success) &&
    !isLoading
  ) {
    return <Error title="잘못된 접근입니다." />
  }

  const scanStartTerm = termsData.scanStartTerm
  const customTitle = `${name}님의 ${scanStartTerm.title}`

  return (
    <div className="mx-auto w-full items-center justify-center px-[1rem] py-[5rem] lg:px-[9rem]">
      {toastOpen && (
        <div
          className="body2 fixed bottom-20 left-1/2 z-[9999] flex w-fit -translate-x-1/2 items-center justify-center rounded-3xl bg-black/60 px-8 py-2 text-white"
          style={{
            textAlign: 'center',
            whiteSpace: 'pre',
          }}
        >
          {toastMessage}
        </div>
      )}
      {/* 상단 안내 문구 영역 */}
      <div className="flex flex-col items-center">
        <div className="text-blue-primary title2">스캔을 시작해주세요!</div>
        <div className="btn1 mb-[3.12rem] mt-[0.75rem]">
          안녕하세요 <span className="text-blue-primary">{name}</span>님,
          의뢰해주신 스캔 준비를 완료했어요.
          <br />
          아래 약관을 동의해주시면 바로 작업을 시작할게요!
        </div>

        <div className="customAccordion mx-auto w-full min-w-[20rem] max-w-[54rem] rounded-xl bg-white p-[1rem] md:p-[3.12rem]">
          <Accordion
            title={customTitle}
            contents={scanStartTerm.contents}
            isCheck={accepted}
            onClick={() => setAccepted(!accepted)}
          />
        </div>

        <div className="mt-[3.12rem] flex w-full items-center justify-center">
          <Button
            className="mx-auto w-full max-w-[30rem]"
            variant="primary"
            size="md"
            disabled={!accepted}
            onClick={() => scanMutate()}
          >
            스캔하기
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ScanAgreePage
