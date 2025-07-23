import { debounce } from 'lodash'
import { useCallback, useMemo, useState } from 'react'
import type {
  EstimateOrderPriceData,
  EstimateOrderPriceRequest,
} from '../api/order'
import { estimateOrderPrice } from '../api/order'
import type { RestoreOption } from '../types'

export const useScanPrice = () => {
  const [priceData, setPriceData] = useState<EstimateOrderPriceData | null>(
    null
  )

  const [totalPriceData, setTotalPriceData] =
    useState<EstimateOrderPriceData | null>(null)

  const handleEstimatePrice = useCallback(
    async ({
      name,
      pages,
      restoreOption,
      is_ocr_enabled,
      recovery_option_price,
    }: {
      name: string
      pages: number
      restoreOption: RestoreOption
      is_ocr_enabled: boolean
      recovery_option_price?: number
    }) => {
      const response = await estimateOrderPrice({
        documents: [
          {
            name: name || 'test',
            page_count: pages || 0,
            recovery_option: restoreOption,
            is_ocr_enabled: is_ocr_enabled,
            is_checked: true,
            recovery_option_price: recovery_option_price
              ? recovery_option_price
              : undefined,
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

  const handleTotalEstimatePrice = useCallback(
    async ({
      documents,
      is_one_day_scan,
      delivery_price,
    }: EstimateOrderPriceRequest) => {
      const response = await estimateOrderPrice({
        documents,
        is_one_day_scan,
        coupon_id: undefined,
        delivery_price,
      })
      if (response.data) {
        setTotalPriceData(response.data)
      }
    },
    []
  )

  const debouncedEstimatePrice = useMemo(
    () =>
      debounce(
        ({
          name,
          pages,
          restoreOption,
          is_ocr_enabled,
          recovery_option_price,
        }) =>
          handleEstimatePrice({
            name,
            pages,
            restoreOption,
            is_ocr_enabled,
            recovery_option_price,
          }),
        300
      ),
    [handleEstimatePrice]
  )

  const debouncedTotalEstimatePrice = useMemo(
    () =>
      debounce(
        ({ documents, is_one_day_scan, delivery_price }) =>
          handleTotalEstimatePrice({
            documents,
            is_one_day_scan,
            delivery_price,
          }),
        300
      ),
    [handleTotalEstimatePrice]
  )

  return {
    debouncedEstimatePrice,
    priceData,
    setPriceData,
    handleTotalEstimatePrice,
    totalPriceData,
    debouncedTotalEstimatePrice,
    setTotalPriceData,
  }
}
