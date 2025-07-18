'use client'

import { sendPDFFile } from '@/api/orders/apis'
import failSendFile from '@/assets/images/failSendFile.svg'
import sendFile from '@/assets/images/sendFile.svg'
import successSendFile from '@/assets/images/successSendFile.svg'
import { Button, Confirm } from '@tookscan/components'
import Image from 'next/image'
import { useState } from 'react'

// ## 파일전송 모달 - 파일전송, 성공, 실패 모두 하나의 모달 안에 있습니당####ㄴ미ㅏ너ㅏ머ㅣ낭ㅁㄴㅁ녱ㅁㅇㅃ{에베베베베베

interface SendFileModalProps {
  orderId: string
  onClose: () => void
  onSuccess: () => void
}

type ModalState = 'idle' | 'success' | 'error'

const SendFileModal = ({ orderId, onClose, onSuccess }: SendFileModalProps) => {
  const [modalState, setModalState] = useState<ModalState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSendCheck = async () => {
    try {
      // TODO: 파일 전송 API 연결하기!!!! 중요!!!!
      await sendPDFFile(orderId)
      // 그냥 API 보낼 때 id만 보내는거라서 그대로 만들었습니당
      setModalState('success')
    } catch (error) {
      const reason =
        error instanceof Error
          ? error.message
          : '알 수 없는 오류가 발생했습니다.'
      setErrorMessage(reason)

      setModalState('error')
    }
  }

  const handleSuccessClose = () => {
    // 모달 외부에 성공 알림
    onSuccess()
    onClose()
  }

  return (
    <Confirm title="파일전송">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        {modalState === 'idle' && (
          <>
            <Image src={sendFile} alt="파일전송" />
            <div className="flex flex-col items-center gap-[0.5rem]">
              <p className="text-lg font-bold">스캔 파일을 전송할게요</p>
              <p className="text-sm text-gray-400">밥값 벌어오는 중</p>
            </div>

            <div className="flex w-full gap-3">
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
                onClick={handleSendCheck}
              >
                확인
              </Button>
            </div>
          </>
        )}

        {/* 2) 성공 (success) */}
        {modalState === 'success' && (
          <>
            <Image src={successSendFile} alt="성공" />
            <div className="flex flex-col items-center gap-[0.5rem]">
              <p className="text-lg font-bold">파일전송을 완료했어요!</p>
              <p className="text-sm text-gray-400">밥값 벌어오기 성공!</p>
            </div>

            <div className="flex w-full gap-3">
              <Button
                className="flex-1"
                variant="primary"
                size="md"
                onClick={handleSuccessClose}
              >
                확인
              </Button>
            </div>
          </>
        )}

        {modalState === 'error' && (
          <>
            <Image src={failSendFile} alt="에러" />
            <div className="flex flex-col items-center gap-[0.5rem]">
              <p className="text-lg font-bold">파일전송을 실패했어요.</p>
              <p className="text-sm text-gray-400">{errorMessage}</p>
            </div>

            <div className="flex w-full gap-3">
              <Button
                className="flex-1"
                variant="primary"
                size="md"
                onClick={onClose}
              >
                확인
              </Button>
            </div>
          </>
        )}
      </div>
    </Confirm>
  )
}

export default SendFileModal
