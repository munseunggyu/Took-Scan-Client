import { AdminButton } from '@tookscan/components'
import Image from 'next/image'
import type { ReactNode } from 'react'

interface Props {
  title: string
  image: string
  description: string | ReactNode
  handleChangeOrderStatus: () => void
  closeModal: () => void
  isError?: boolean
}

export const AdminAltModal = ({
  title,
  image,
  description,
  handleChangeOrderStatus,
  closeModal,
  isError,
}: Props) => {
  return (
    <div
      role="dialog"
      aria-labelledby="modal-title"
      className="flex w-full flex-col items-center"
    >
      <h3 id="modal-title" className="h3 pb-[28px] pt-2">
        {title}
      </h3>
      <hr className="h-[1px] w-full bg-gray-300" />
      <div className="flex flex-col items-center justify-center pb-12 pt-8">
        <Image src={image || ''} alt="arrive-image" width={120} height={120} />

        <p className="body2 mt-3 text-center">
          {typeof description === 'string' ? (
            <>
              해당 주문의 상태를
              <br />
              <span className="text-blue-primary">{description}</span>
              (으)로 변경합니다.
            </>
          ) : (
            description
          )}
        </p>
      </div>
      <div className="flex w-full gap-2">
        <AdminButton
          variant="secondary"
          className="w-full"
          size="md"
          onClick={closeModal}
        >
          취소
        </AdminButton>
        <AdminButton
          className="w-full"
          size="md"
          isError={isError}
          onClick={handleChangeOrderStatus}
        >
          확인
        </AdminButton>
      </div>
    </div>
  )
}
