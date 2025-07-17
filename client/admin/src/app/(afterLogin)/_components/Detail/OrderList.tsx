import { deleteDocuments, putDocuments } from '@/api/orders/apis'
import { SelectBar } from '@/components'
import { ParticularColumns } from '@/components/Columns/ParticularColumns'
import { DataTable } from '@/components/Table/DataTable'
import type { RealDocument } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { ScanStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import RequestPaymentModal from '../../../../app/_components/RequestPaymentModal'
import { useOrderStore } from '../../../../stores/OrderStore'
import { useGetOrderDetail } from '../../orders/list/[orderId]/_hooks'

interface Particular extends RealDocument {
  scanButton: string
  isChecked: boolean
}
export const OrderList = () => {
  const params = useParams()
  const orderId = String(params.orderId)
  const { openModal, closeModal } = useModal()
  const queryClient = useQueryClient()
  const [newId, setNewId] = useState(1)

  const [documents, setDocuments] = useState<Particular[]>([])
  const [editMode, setEditMode] = useState(false)
  const [selectedDocuments, setSelectedDocuments] = useState<number[]>([])
  const [paymentData, setPaymentData] = useState({
    documentPrice: 0,
    deliveryPrice: 0,
    totalPrice: 0,
  })
  const { setOrderCount } = useOrderStore()
  const [paymentRequested, setPaymentRequested] = useState(false)

  useEffect(() => {
    fetchOrderDetail()
  }, [])

  const { data, isLoading } = useGetOrderDetail({ orderId })
  const { mutate } = useMutation({
    mutationKey: ['order', 'detail', orderId],
    mutationFn: () =>
      putDocuments(orderId, documents, paymentData.deliveryPrice),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order', 'detail', orderId] })
    },
  })

  const fetchOrderDetail = async () => {
    try {
      if (!data) return
      const docs: Particular[] = data.data.real_documents.map(
        (doc: RealDocument) => ({
          ...doc,
          scanButton: '',
          isChecked: false,
        })
      )
      setDocuments(docs)
      setOrderCount(docs.length)

      const payment = data.data.payment_info

      if (payment) {
        setPaymentData({
          documentPrice: payment.documents_price,
          deliveryPrice: payment.delivery_price,
          totalPrice: payment.total_price,
        })
      }
    } catch (error) {
      console.error('Error fetching order details:', error)
    } finally {
      // setLoading(false)
    }
  }
  const addDocument = () => {
    const emptyData = {
      scanButton: '',
      isChecked: false,
      id: newId,
      name: '',
      page_count: 0,
      recovery_option: 'DISCARD',
      price: 0,
      additional_price: 0,
      scan_status: 'UNABLE' as ScanStatus,
    }
    setDocuments((prev) => {
      return [...prev, emptyData]
    })
    setNewId((prev) => prev + 1)
  }
  const changeDocumentsData = (
    name: string,
    value: string | number,
    id: number
  ) => {
    setDocuments((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            [name]: value,
          } as Particular
        }
        return {
          ...item,
        }
      }) as Particular[]
    })
  }

  const handleSelectDocument = (documentId: number, isSelected: boolean) => {
    if (isSelected) {
      setSelectedDocuments((prev) => [...prev, documentId])
    } else {
      setSelectedDocuments((prev) => prev.filter((id) => id !== documentId))
    }
  }

  const handleDeleteDocuments = async () => {
    try {
      await deleteDocuments(selectedDocuments)
      fetchOrderDetail()
      setSelectedDocuments([])
    } catch (error) {
      console.error('Error deleting documents:', error)
    }
  }

  const handleRequestPaymentModal = () => {
    setPaymentRequested(true)
    openModal(
      <RequestPaymentModal
        onClose={closeModal}
        orderId={orderId}
        onSuccess={() => {
          queryClient.invalidateQueries({
            predicate: (query) => {
              const queryKey = query.queryKey
              return (
                queryKey[0] === 'order' &&
                queryKey[1] === 'detail' &&
                queryKey[2] === orderId
              )
            },
          })
          closeModal()
        }}
        bookPrice={paymentData.documentPrice}
        deliveryPrice={paymentData.deliveryPrice}
        paymentPrice={paymentData.totalPrice}
      />
    )
  }

  useEffect(() => {
    fetchOrderDetail()
  }, [data])

  return (
    <div className="flex h-full flex-col">
      <SelectBar
        selectedCount={selectedDocuments.length}
        onDelete={handleDeleteDocuments}
      />

      <div className="mt-4 h-full">
        {isLoading ? (
          <p>로딩 중...</p>
        ) : (
          <DataTable
            data={documents}
            columns={ParticularColumns(
              handleSelectDocument,
              editMode,
              changeDocumentsData
            )}
          />
        )}
      </div>

      {/* 하단 결제 정보 및 버튼들 */}
      <div className="mt-6 flex flex-col items-end justify-end gap-4 text-end">
        {editMode && (
          <Button
            className="flex w-full items-center border-none"
            variant="secondary"
            onClick={addDocument}
          >
            상품추가
            <Icon id="plus" width={16} height={16} />
          </Button>
        )}
        <div className="flex w-full flex-col items-end justify-end">
          <div className="flex gap-2">
            <span className="text-gray-600">상품금액</span>
            <span className="font-semibold">
              {formatWon(paymentData.documentPrice)}
            </span>
          </div>
          <div className="flex items-center justify-end gap-2">
            <span className="text-gray-600">배송비</span>

            {editMode ? (
              <input
                value={paymentData.deliveryPrice}
                className={'w-[50%] rounded-md border p-2 outline-none'}
                disabled={!editMode}
                type="number"
                onChange={(e) => {
                  setPaymentData((prev) => ({
                    ...prev,
                    deliveryPrice: Number(e.target.value),
                  }))
                }}
              />
            ) : (
              <span className="font-semibold">
                {formatWon(paymentData.deliveryPrice)}
              </span>
            )}
          </div>
          <div className="mt-2 flex gap-2 pt-2">
            <span className="text-lg font-bold">총합계</span>
            <span className="text-lg font-bold text-blue-600">
              {formatWon(paymentData.totalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* 수정하기 & 결제요청 버튼 */}
      <div className="flex w-full justify-end">
        <div className="flex flex-row gap-2">
          {editMode && (
            <Button
              variant="secondary"
              isError
              size="sm"
              className="cursor-pointer"
              onClick={() => {
                setEditMode(false)
              }}
            >
              취소
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              if (!editMode) {
                setEditMode(true)
              } else {
                setEditMode(false)
                mutate()
              }
            }}
          >
            {editMode ? '수정완료' : '수정하기'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleRequestPaymentModal}
            disabled={
              data?.data.order_status !== 'COMPANY_ARRIVED' || paymentRequested
            }
          >
            결제요청
          </Button>
        </div>
      </div>
    </div>
  )
}
