import { OrderDetailMainBlock } from './_components'

const OrderDetailPage = async ({
  params,
}: {
  params: Promise<{ orderId: string }>
}) => {
  const { orderId } = await params
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col rounded-md bg-white px-6">
      <OrderDetailMainBlock orderId={orderId} />
    </div>
  )
}

export default OrderDetailPage
