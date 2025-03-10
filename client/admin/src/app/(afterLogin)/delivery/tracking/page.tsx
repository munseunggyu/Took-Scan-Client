'use client'
import { getTrackingOverview } from '@/api/delivery'
import { SearchBar } from '@/components'
import { WaybillTable } from '@/components/Table/DeliverManagementTanle/WaybillTable'
import type { OrderStatus } from '@tookscan/types'
import { useEffect, useState } from 'react'

const trackingPage = () => {
  interface Order {
    orderId: number
    orderNumber: string
    name: string
    phone: string
    status: OrderStatus
    totalCharge: number
    address: string
    waybill: number
  }

  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrderList()
  }, [])

  const fetchOrderList = async () => {
    try {
      setLoading(true)
      const orders = await getTrackingOverview()
      setOrders(orders.map((order) => ({ ...order, waybill: 0 })))
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar onSearch={() => {}} />
      <div className="flex flex-row gap-4">
        <div className="flex w-full flex-col gap-4 rounded-md bg-white p-6">
          {loading ? <p>로딩 중...</p> : <WaybillTable data={orders} />}
        </div>
      </div>
    </div>
  )
}

export default trackingPage
