import { Pagination, SelectBar } from '@/components'
import { ParticularTable } from '@/components/Table/OrderManagementTable/ParticularTable'
import { useEffect, useState } from 'react'
import { getOrderDetailOverviews, deleteDocuments } from '@/api/order'

interface Particular {
  id: number
  bookId: string
  pages: number
  recoveryOption: string
  price: number
  additionalPrice: number
  scan: string
  scanButton: string
  isChecked: boolean
}
export const OrderList = () => {
  useEffect(() => {
    fetchOrderDetail()
  }, [])

  const [documents, setDocuments] = useState<Particular[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDocuments, setSelectedDocuments] = useState<number[]>([])

  useEffect(() => {
    fetchOrderDetail()
  }, [])
  const orderId = 4

  const fetchOrderDetail = async () => {
    try {
      setLoading(true)
      const orderDetail = await getOrderDetailOverviews(orderId)
      const docs: Particular[] = orderDetail.data.real_documents.map((doc) => ({
        id: doc.id,
        bookId: doc.name,
        pages: doc.page_count,
        recoveryOption: doc.recovery_option,
        price: doc.price,
        additionalPrice: doc.additional_price,
        scan: doc.scan_status,
        scanButton: '스캔',
        isChecked: false,
      }))
      setDocuments(docs)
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

  return (
    <div>
      {/* 선택/삭제 기능을 제공하는 SelectBar */}
      <SelectBar
        selectedCount={selectedDocuments.length}
        onDelete={handleDeleteDocuments}
      />

      {/* 테이블 영역 */}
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

      {/* 페이지네이션 */}
      <div className="mt-4 flex w-full items-center justify-center">
        <Pagination
          totalPages={0}
          onPageChange={(page: number) => {
            console.log(`Page changed to: ${page}`)
          }}
          currentPage={0}
        />
      </div>
    </div>
  )
}
