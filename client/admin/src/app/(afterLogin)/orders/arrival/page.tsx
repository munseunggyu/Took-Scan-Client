'use client'

import DeleteOrderModal from '@/app/_components/DeleteOrderModal'
import DeliverCheckModal from '@/app/_components/DeliverCheckModal'
import { Pagination, SearchBar, SelectBar } from '@/components'
import { CompanyDeliverTable } from '@/components/Table/OrderManagementTable/CompanyDeliverTable'
import { useModal } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import type { OrderStatus } from '../../../../../../../packages/types/order'
import { getOrderSummaries } from '../../../../api/order'

interface CompanyDeliver {
  orderId: string
  orderNumber: string
  name: string
  phone: string
  quantity: number
  status: OrderStatus
  price: number
  orderDate: string
  buttonText: string
  isChecked: boolean
}

const ArrivalPage = () => {
  const [orders, setOrders] = useState<CompanyDeliver[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOrders, setSelectedOrders] = useState<string[]>([])
  const { openModal, closeModal } = useModal()

  useEffect(() => {
    fetchOrderList()
  }, [])

  const fetchOrderList = async () => {
    try {
      setLoading(true)
      const orders = await getOrderSummaries()
      setOrders(
        orders.map((order) => ({
          ...order,
          isChecked: false,
          buttonText: '도착확인',
          status: order.status as OrderStatus,
        }))
      )
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSingleDeliverCheck = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderId === orderId
          ? { ...order, status: 'COMPANY_ARRIVED' as OrderStatus }
          : order
      )
    )
  }

  const handleDeliverCheckModal = () => {
    openModal(
      <DeliverCheckModal
        orderIds={selectedOrders}
        onClose={closeModal}
        onSuccess={() => {
          setOrders((prev) =>
            prev.map((order) =>
              selectedOrders.includes(order.orderId)
                ? { ...order, status: 'COMPANY_ARRIVED' as OrderStatus }
                : order
            )
          )
          setSelectedOrders([])
        }}
      />
    )
  }

  const handleDeleteOrderModal = () => {
    openModal(
      <DeleteOrderModal
        orderIds={selectedOrders}
        onClose={closeModal}
        onSuccess={() => {
          setSelectedOrders([])
          fetchOrderList()
        }}
      />
    )
  }

  const handleSelectOrder = (orderId: string, isChecked: boolean) => {
    setSelectedOrders((prev) =>
      isChecked ? [...prev, orderId] : prev.filter((id) => id !== orderId)
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar
        searchParams={{
          searchType: '',
          startDate: '',
          endDate: '',
          searchQuery: '',
        }}
        onSearch={function (): void {
          throw new Error('Function not implemented.')
        }}
      />
      <div>
        <div className="flex w-full flex-col gap-4 rounded-md bg-white p-6">
          <h1 className="text-[1.5rem] font-semibold">전체</h1>
          <SelectBar
            selectedCount={selectedOrders.length}
            extraActionText="일괄 도착확인"
            onExtraAction={handleDeliverCheckModal}
            onDelete={handleDeleteOrderModal}
          />
          {loading ? (
            <p>로딩 중...</p>
          ) : (
            <CompanyDeliverTable
              data={orders}
              onSelectOrder={handleSelectOrder}
              onSingleStatusChange={handleSingleDeliverCheck}
            />
          )}
        </div>
      </div>
      <div className="flex w-full items-center justify-center">
        <Pagination
          totalPages={0}
          onPageChange={(page: number): void => {
            console.log(`Page changed to: ${page}`)
          }}
          currentPage={0}
        />
      </div>
    </div>
  )
}

export default ArrivalPage
