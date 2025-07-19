import { debounce } from 'lodash'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { estimateOrderPrice } from '../api/order'
import type { RestoreOption } from '../types'

export const useScanPrice = ({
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
  const [totalPrice, setTotalPrice] = useState(0)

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
        setTotalPrice(
          response.data.payment_total -
            response.data.cutting_price -
            response.data.delivery_price
        )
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

  useEffect(() => {
    if (!pages || !restoreOption) {
      setTotalPrice(0)
      return
    }
    debouncedEstimatePrice({
      name: name,
      pages: pages,
      restoreOption: restoreOption,
      is_ocr_enabled: is_ocr_enabled,
    })
  }, [name, pages, restoreOption, is_ocr_enabled])
  return { totalPrice }
}
