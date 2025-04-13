'use client'

import DeleteOrderModal from '@/app/_components/DeleteOrderModal'
import DeliverCheckModal from '@/app/_components/DeliverCheckModal'
import SizeDropdown from '@/app/_components/SizeDropdown'
import { Pagination, SearchBar, SelectBar } from '@/components'
import { CompanyDeliverTable } from '@/components/Table/OrderManagementTable/CompanyDeliverTable'
import { formatDate } from '@tookscan/components'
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
  const [totalPage, setTotalPage] = useState(0)
  const [totalCount, setTotlaCount] = useState(0)
  const startDate = formatDate(
    new Date(new Date().setMonth(new Date().getMonth() - 1)),
  )
  const endDate = formatDate(new Date())
  const initialSearchParams = {
    page: 1,
    size: 10,
    searchQuery: '',
    startDate,
    endDate,
    searchType: 'order-name',
  }
  const [searchParams, setSearchParams] = useState(initialSearchParams)
  useEffect(() => {
    fetchOrderList()
  }, [searchParams])

  const fetchOrderList = async () => {
    try {
      setLoading(true)
      const data = await getOrderSummaries(searchParams)
      if (!data) return

      setOrders(
        data.orders.map((order) => ({
          ...order,
          isChecked: false,
          buttonText: '도착확인',
          status: order.status as OrderStatus,
        })),
      )
      setTotlaCount(data.page_info.total_item)
      setTotalPage(data.page_info.total_page)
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
          : order,
      ),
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
                : order,
            ),
          )
          setSelectedOrders([])
        }}
      />,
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
      />,
    )
  }

  const handleSelectOrder = (orderId: string, isChecked: boolean) => {
    setSelectedOrders((prev) =>
      isChecked ? [...prev, orderId] : prev.filter((id) => id !== orderId),
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar
        onSearch={(value) => {
          setSearchParams((prev) => {
            return {
              ...prev,
              ...value,
            }
          })
        }}
        searchParams={searchParams}
        // searchOptions={searchOptions}
      />
      <div>
        <div className="flex w-full flex-col gap-4 rounded-md bg-white p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-[1.5rem] font-semibold">
              전체 <span className="text-blue-primary">{totalCount}</span>
            </h1>
            <SizeDropdown
              size={searchParams.size}
              onChangSize={(value) => {
                setSearchParams((prev) => ({
                  ...prev,
                  size: value,
                }))
              }}
            />
          </div>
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
          <div className="flex w-full items-center justify-center">
            <Pagination
              totalPages={totalPage || 1}
              onPageChange={(page: number): void => {
                setSearchParams((prev) => ({
                  ...prev,
                  page,
                }))
              }}
              currentPage={searchParams.page}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArrivalPage
