'use client'

import { useEstimatedOrderPrice } from '@/api/order/queries'
import {
  BottomActionBar,
  Button,
  Divider,
  OnedayCard,
  ShoppingCard,
} from '@tookscan/components'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { CouponSection } from './sections/CouponSection'
import { PricingSection } from './sections/PricingSection'

const ShoppingInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const {
    context,
    onedayScan,
    setOnedayScan,
    toggleBookChecked,
    toggleAllBookChecked,
  } = useApplyFunnelStore()

  // 체크된 책만 사용
  const checkedBooks = context.books.filter((book) => book.isChecked)

  // API로 가격 계산
  const { data: response } = useEstimatedOrderPrice({
    documents: checkedBooks.map((book) => ({
      name: book.name,
      page_count: book.pages || 0,
      recovery_option: book.restoreOption || 'DISCARD',
    })),
    is_one_day_scan: onedayScan,
    coupon_id: context.couponInfo?.id,
  })

  const zeroPrice = {
    documents_price: 0,
    cutting_price: 0,
    delivery_price: 0,
    one_day_scan_price: 0,
    payment_total: 0,
  }

  const priceData =
    checkedBooks.length === 0 ? zeroPrice : (response?.data ?? zeroPrice)

  return (
    <div className="mb-[48px]">
      <div className="mb-8 flex flex-col gap-4 px-6">
        <ShoppingCard
          toggleBookChecked={toggleBookChecked}
          toggleAllBookChecked={toggleAllBookChecked}
          allBooks={context.books}
          checkedBooks={checkedBooks}
        />
        <OnedayCard onedayScan={onedayScan} setOnedayScan={setOnedayScan} />
      </div>
      <Divider size="md" />
      <div className="px-8 py-6 pb-4">
        <CouponSection />
      </div>
      <Divider size="md" />
      <div className="px-6 py-8">
        <PricingSection
          onedayScan={onedayScan}
          books={checkedBooks}
          couponInfo={context.couponInfo}
          documentsPrice={priceData.documents_price}
          cuttingPrice={priceData.cutting_price}
          deliveryPrice={priceData.delivery_price}
          oneDayScanPrice={priceData.one_day_scan_price}
          paymentTotal={priceData.payment_total}
        />
      </div>
      <BottomActionBar>
        <div className="px-6 py-5">
          <Button
            size="md"
            variant="primary"
            className="h2 w-full"
            onClick={goToNextStep}
            disabled={priceData.payment_total === 0}
          >
            {priceData.payment_total.toLocaleString()}원 주문하기
          </Button>
        </div>
      </BottomActionBar>
    </div>
  )
}

export default ShoppingInfo
