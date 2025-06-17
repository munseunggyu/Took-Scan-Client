import { OrderDetailContent } from '../_components/OrderDetailContent'

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = await params

  return (
    <div>
      <div className="bg-black-100">
        <div className="mx-auto max-w-3xl bg-white">
          <div className="px-6 pt-8">
            <h1 className="text-text-normal text-2xl font-bold">주문 상세</h1>
          </div>
        </div>
      </div>
      <OrderDetailContent orderId={orderId} />
    </div>
  )
}
