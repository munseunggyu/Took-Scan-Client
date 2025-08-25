'use client'

import { type RealDocument } from '@/api/orders'
import { AdminAltModal } from '@/components/common/AdminAltModal'
import { Icon, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useScanPrice } from '@tookscan/hooks/useScanPrice'
import type { OrderStatus, RestoreOption } from '@tookscan/types'
import { formatWon, RESTORE_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'
import { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { PdfUploadRow } from '.'

interface Props {
  document: RealDocument
  idx: number
  orderStatus: OrderStatus
  isOrderChangeableStatus: boolean
  handleDelete: (index: number) => void
  orderId: string
  totalCount: number
  isManualPdf: boolean
  setIsManualPdf: (isManualPdf: boolean) => void
}
export const DocumentItem = ({
  document: initialDocument,
  idx,
  orderStatus,
  isOrderChangeableStatus,
  handleDelete,
  totalCount,
  isManualPdf,
  setIsManualPdf,
}: Props) => {
  const { debouncedEstimatePrice, priceData, setPriceData } = useScanPrice()
  const { control, register, setValue, watch } = useFormContext()
  const documents = watch('documents')
  const document = documents?.[idx]

  const isShowPdf =
    orderStatus !== 'APPLY_COMPLETED' &&
    orderStatus !== 'COMPANY_ARRIVED' &&
    orderStatus !== 'PAYMENT_WAITING'

  const documentData = useMemo(() => {
    return isOrderChangeableStatus ? document : initialDocument
  }, [isOrderChangeableStatus, initialDocument, document])

  useEffect(() => {
    if (!isOrderChangeableStatus) {
      setPriceData(null)
      return
    }

    debouncedEstimatePrice({
      name: document.name,
      pages: document.page_count,
      restoreOption: document.recovery_option as RestoreOption,
      is_ocr_enabled:
        document.is_ocr_enabled === true ||
        (document.is_ocr_enabled as unknown) === 'true',
      recovery_option_price: document.recovery_option_price,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isOrderChangeableStatus,
    document.page_count,
    document.recovery_option,
    document.is_ocr_enabled,
    document.recovery_option_price,
  ])

  const { openModal, closeModal } = useModal()
  const handleDeleteDocument = () => {
    openModal(
      <AdminAltModal
        title="삭제 확인"
        image={'/images/cancel-image.png'}
        description={
          <>
            <p>해당 책을 삭제하시겠습니까?</p>
          </>
        }
        handleChangeOrderStatus={() => {
          handleDelete(idx)
          closeModal()
        }}
        closeModal={closeModal}
      />
    )
  }

  return (
    <div key={document.id} className="flex">
      <div className="w-[50px] border-b border-r p-3 text-center">
        {idx + 1}
      </div>
      <div className="flex-1 border-b py-3 text-center">
        {isOrderChangeableStatus ? (
          <InputField className="px-2" {...register(`documents.${idx}.name`)} />
        ) : (
          documentData.name
        )}
      </div>
      <div className="flex flex-1 text-center">
        <div className="flex-1 border border-r p-3">
          {isOrderChangeableStatus ? (
            <Controller
              control={control}
              name={`documents.${idx}.page_count`}
              render={({ field }) => (
                <InputField
                  className="px-2"
                  {...field}
                  onChange={(e) => {
                    // page수 변경 시 복원 옵션 가격 초기화
                    setValue(`documents.${idx}.page_count`, e.target.value)
                    setValue(`documents.${idx}.recovery_option_price`, null)
                  }}
                />
              )}
            />
          ) : (
            formatWon(documentData.page_count, false)
          )}
        </div>
        <div className="flex-1 border border-r p-3">
          {isOrderChangeableStatus ? (
            <InputField
              className="px-2"
              key={priceData?.documents[0].page_price}
              defaultValue={formatWon(
                priceData?.documents[0].page_price || documentData.page_price,
                false
              )}
              readOnly
            />
          ) : (
            formatWon(documentData.page_price, false)
          )}
        </div>
      </div>
      <div className="flex flex-1 text-center">
        <div className="flex flex-1 border border-r p-3">
          {isOrderChangeableStatus ? (
            <select
              {...register(`documents.${idx}.recovery_option`)}
              defaultValue={document.recovery_option}
              onChange={(e) => {
                setValue(`documents.${idx}.recovery_option`, e.target.value)
                let price = 0
                if (e.target.value === 'SPRING') {
                  price = springPrice(document.page_count)
                }
                setValue(`documents.${idx}.recovery_option_price`, price)
              }}
            >
              {RESTORE_OPTIONS.map((option) => (
                <option key={option.type} value={option.type}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            RESTORE_OPTIONS.find(
              (option) => option.type === document.recovery_option
            )?.label
          )}
        </div>
        <div className="flex-1 border border-r p-3">
          {isOrderChangeableStatus ? (
            <InputField
              className="px-2"
              {...register(`documents.${idx}.recovery_option_price`)}
              key={documentData.recovery_option}
              value={priceData?.documents[0].recovery_price}
              readOnly={documentData.recovery_option !== 'SPRING'}
            />
          ) : (
            formatWon(documentData.recovery_option_price, false)
          )}
        </div>
      </div>
      <div className="flex flex-1 text-center">
        <div className="flex flex-1 border border-r p-3">
          {isOrderChangeableStatus ? (
            <select
              value={
                document.is_ocr_enabled === true ||
                document.is_ocr_enabled === 'true'
                  ? 'true'
                  : 'false'
              }
              onChange={(e) => {
                setValue(`documents.${idx}.is_ocr_enabled`, e.target.value)
              }}
            >
              <option value="true">사용</option>
              <option value="false">미사용</option>
            </select>
          ) : document.is_ocr_enabled ? (
            '사용'
          ) : (
            '미사용'
          )}
        </div>
        <div className="flex-1 border border-r p-3">
          {isOrderChangeableStatus ? (
            <div className="bg-black-50 body2 flex h-[48px] items-center rounded-lg border px-4">
              {formatWon(priceData?.ocr_price, false)}
            </div>
          ) : (
            formatWon(documentData.ocr_price, false)
          )}
        </div>
      </div>
      <div className="w-[150px] border-b p-3 text-center">
        {isOrderChangeableStatus ? (
          <InputField
            className="px-2"
            key={priceData?.documents[0].document_price}
            defaultValue={formatWon(
              priceData?.documents[0].document_price || document.total_price,
              false
            )}
            readOnly
          />
        ) : (
          formatWon(documentData.total_price, false)
        )}
      </div>
      {isShowPdf && (
        <PdfUploadRow
          document={document}
          isManualPdf={isManualPdf}
          setIsManualPdf={setIsManualPdf}
        />
      )}
      {isOrderChangeableStatus && (
        <div
          className={clsx(
            'flex items-center justify-center border-b border-l',
            'w-[80px]'
          )}
        >
          <button
            disabled={totalCount === 1}
            onClick={handleDeleteDocument}
            type="button"
          >
            <Icon
              id="trash"
              className={clsx(
                'h-5 w-5',
                totalCount === 1 ? 'text-gray-300' : 'text-error'
              )}
            />
          </button>
        </div>
      )}
    </div>
  )
}

const springPrice = (pages?: number) => {
  if (!pages || pages <= 400) return 3000
  return 3000 + Math.ceil((pages - 400) / 300) * 3000
}
