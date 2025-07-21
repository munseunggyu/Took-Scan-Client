import { debounce } from 'lodash'
import { useCallback, useMemo, useState } from 'react'
import type { EstimateOrderPriceData } from '../api/order'
import { estimateOrderPrice } from '../api/order'
import type { RestoreOption } from '../types'

export const useScanPrice = () => {
  const [priceData, setPriceData] = useState<EstimateOrderPriceData | null>(
    null
  )

  const handleEstimatePrice = useCallback(
    async ({
      name,
      pages,
      restoreOption,
      is_ocr_enabled,
    }: {
      name: string
      pages: number
      restoreOption: RestoreOption
      is_ocr_enabled: boolean
    }) => {
      const response = await estimateOrderPrice({
        documents: [
          {
            name: name || 'test',
            page_count: pages || 0,
            recovery_option: restoreOption,
            is_ocr_enabled: is_ocr_enabled,
            is_checked: true,
          },
        ],
        is_one_day_scan: false,
        coupon_id: undefined,
      })
      if (response.data) {
        setPriceData(response.data)
      }
    },
    []
  )

  const debouncedEstimatePrice = useMemo(
    () =>
      debounce(
        ({ name, pages, restoreOption, is_ocr_enabled }) =>
          handleEstimatePrice({ name, pages, restoreOption, is_ocr_enabled }),
        300
      ),
    [handleEstimatePrice]
  )

  return { debouncedEstimatePrice, priceData, setPriceData }
}
