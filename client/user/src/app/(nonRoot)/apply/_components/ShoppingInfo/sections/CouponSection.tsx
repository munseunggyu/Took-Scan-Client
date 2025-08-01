'use client'

import { useApplyCoupon } from '@/api'
import type { CouponType } from '@/types/order'
import { Button, InputField } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
// XLGFXDR2FH
// export type CouponType =
//   | 'DELIVERY_PRICE_FREE'
//   | 'PERCENTAGE'
//   | 'AMOUNT'
//   | 'OCR_FREE'
interface Props {
  handleChangeCoupon: (couponId: string) => void
  couponId?: string
  couponCode?: string
  couponPercentage?: number
  couponPrice?: number
  couponType?: CouponType
}
export function CouponSection({
  handleChangeCoupon,
  couponId,
  couponCode,
  couponPercentage,
  couponPrice,
  couponType,
}: Props) {
  const [coupon, setCoupon] = useState('')
  const [msg, setMsg] = useState('')

  const aleadyApplied = !!couponId
  const couponDiscountMessage = (
    couponType: CouponType,
    couponPrice: number,
    couponPercentage: number
  ) => {
    switch (couponType) {
      case 'DELIVERY_PRICE_FREE':
        return '배송비 할인'
      case 'PERCENTAGE':
        return `${couponPercentage}% 할인`
      case 'AMOUNT':
        return `${formatWon(couponPrice ?? 0)} 할인`
      case 'OCR_FREE':
        return 'OCR 비용'
      default:
        return ''
    }
  }

  const { mutate: applyCoupon } = useApplyCoupon({
    onSuccess: (data) => {
      handleChangeCoupon(data.data.id)
    },
    onError: (error) => {
      if (error.error.code === 40415) {
        setMsg('쿠폰 코드를 다시 확인해주세요.')
      } else {
        setMsg(error.error.message)
      }
    },
  })

  useEffect(() => {
    if (couponType) {
      setCoupon(couponCode)
      setMsg(
        `쿠폰을 적용해서 ${couponDiscountMessage(
          couponType,
          couponPrice,
          couponPercentage
        )} 할인 받았어요!`
      )
    }
  }, [couponType])
  return (
    <div className="space-y-1 rounded-xl bg-white">
      <div className="space-y-2">
        <div className="space-y-[2px]">
          <strong className="h3">할인 쿠폰</strong>
          <p className="text-text-alternative caption1">
            쿠폰코드를 입력하면 즉시 할인혜택이 적용됩니다.
          </p>
        </div>
        <div className="flex w-full flex-row gap-2">
          <InputField
            type="text"
            className="max-w-full"
            value={coupon}
            onChange={(e) => {
              const value = e.target.value
              const noSpaces = value.replace(/\s/g, '')
              setCoupon(noSpaces)
            }}
            placeholder="쿠폰 코드"
            disabled={aleadyApplied}
          />
          <Button
            size="md"
            disabled={coupon?.length < 9 || aleadyApplied}
            onClick={() => applyCoupon(coupon)}
            className="h-[46px] min-w-[104px]"
            variant="secondary"
          >
            <p className="btn1">확인</p>
          </Button>
        </div>
      </div>

      <p
        className={clsx(
          'caption1 mt-[-4px]',
          aleadyApplied ? 'text-blue-primary' : 'text-error'
        )}
      >
        {msg ? msg : '\u00A0'}
      </p>
    </div>
  )
}
