import { deleteDocuments, getOrderDetailOverviews } from '@/api/order'
import { SelectBar } from '@/components'
import { ParticularTable } from '@/components/Table/OrderManagementTable/ParticularTable'
import { Button } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { ScanStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import RequestPaymentModal from '../../../../app/_components/RequestPaymentModal'
import { useOrderStore } from '../../../../stores/OrderStore'

interface Particular {
  id: number
  bookId: string
  pages: number
  recoveryOption: string
  price: number
  additionalPrice: number
  scan: ScanStatus
  scanButton: string
  isChecked: boolean
}
export const OrderList = () => {
  const params = useParams()
  const orderId = String(params.orderId)
  const { openModal, closeModal } = useModal()

  useEffect(() => {
    fetchOrderDetail()
  }, [])

  const [documents, setDocuments] = useState<Particular[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDocuments, setSelectedDocuments] = useState<number[]>([])
  const [paymentData, setPaymentData] = useState({
    documentPrice: 0,
    deliveryPrice: 0,
    totalPrice: 0,
  })
  const { setOrderCount } = useOrderStore()
  const [paymentRequested, setPaymentRequested] = useState(false)
  const [orderStatus, setOrderStatus] = useState('')

  useEffect(() => {
    fetchOrderDetail()
  }, [])

  const fetchOrderDetail = async () => {
    try {
      setLoading(true)
      const orderDetail = await getOrderDetailOverviews(orderId)

      setOrderStatus(orderDetail.data.order_status)
      const docs: Particular[] = orderDetail.data.real_documents.map(
        (doc: {
          id: number
          name: string
          page_count: number
          recovery_option: string
          price: number
          additional_price: number
          scan_status: ScanStatus
        }) => ({
          id: doc.id,
          bookId: doc.name,
          pages: doc.page_count,
          recoveryOption: doc.recovery_option,
          price: doc.price,
          additionalPrice: doc.additional_price,
          scan: doc.scan_status,
          scanButton: '',
          isChecked: false,
        })
      )
      setDocuments(docs)
      setOrderCount(docs.length)

      const payment = orderDetail.data.payment_info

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
      setLoading(false)
    }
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
        onSuccess={() => {}}
        bookPrice={paymentData.documentPrice}
        deliveryPrice={paymentData.deliveryPrice}
        paymentPrice={paymentData.totalPrice}
      />
    )
  }

  return (
    <div>
      <SelectBar
        selectedCount={selectedDocuments.length}
        onDelete={handleDeleteDocuments}
      />

      <div className="mt-4">
        {loading ? (
          <p>로딩 중...</p>
        ) : (
          <ParticularTable
            data={documents}
            onSelectDocument={handleSelectDocument}
          />
        )}
      </div>

      {/* 하단 결제 정보 및 버튼들 */}
      <div className="mt-6 flex flex-col items-end justify-end gap-4 text-end">
        <div className="flex w-full flex-col items-end justify-end">
          <div className="flex gap-2">
            <span className="text-gray-600">상품금액</span>
            <span className="font-semibold">
              {formatWon(paymentData.documentPrice)}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-600">배송비</span>
            <span className="font-semibold">
              {formatWon(paymentData.deliveryPrice)}
            </span>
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
          <Button variant="tertiary" size="sm">
            수정하기
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleRequestPaymentModal}
            disabled={orderStatus !== 'COMPANY_ARRIVED' || paymentRequested}
          >
            결제요청
          </Button>
        </div>
      </div>
    </div>
  )
}
