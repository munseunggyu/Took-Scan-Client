'use client'

import { useEstimatedOrderPrice } from '@/api/order/queries'
import { BottomActionBar, Button } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import {
  CouponSection,
  OnedayCard,
  PricingSection,
  ShoppingCard,
} from './sections'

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
    documents: context.books.map((book) => ({
      name: book.name,
      page_count: book.pages || 0,
      recovery_option: book.restoreOption || 'DISCARD',
      is_ocr_enabled: book.is_ocr_enabled,
      is_checked: book.isChecked,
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
    ocr_price: 0,
    page_count: 0,
    recovery_price: 0,
  }

  const priceData =
    checkedBooks.length === 0 ? zeroPrice : (response?.data ?? zeroPrice)

  return (
    <div className="mb-[48px]">
      <div className="flex flex-col gap-2 px-4">
        <ShoppingCard
          toggleBookChecked={toggleBookChecked}
          toggleAllBookChecked={toggleAllBookChecked}
          allBooks={context.books}
          checkedBooks={checkedBooks}
          documentsPriceData={response?.data?.documents ?? []}
        />
        <OnedayCard onedayScan={onedayScan} setOnedayScan={setOnedayScan} />
        <CouponSection />
      </div>
      <PricingSection onedayScan={onedayScan} totalPriceData={response?.data} />
      <BottomActionBar>
        <div className="px-6 py-5">
          <Button
            size="md"
            variant="primary"
            className="w-full"
            onClick={goToNextStep}
            disabled={priceData.payment_total === 0}
          >
            {formatWon(priceData.payment_total)} 주문하기
          </Button>
        </div>
      </BottomActionBar>
    </div>
  )
}

export default ShoppingInfo
