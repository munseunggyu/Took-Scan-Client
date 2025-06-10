'use client'

import { applyCoupon } from '@/api'
import { Button, InputField } from '@tookscan/components'
import { isCustomApiError } from '@tookscan/types'
import { discountCost, formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { useApplyFunnelStore } from '../../../_stores/useApplyFunnelStore'

export function CouponSection() {
  const [coupon, setCoupon] = useState('')
  const [msg, setMsg] = useState('')
  const { updateCoupon, context } = useApplyFunnelStore()
  const { couponInfo } = context

  const aleadyApplied = !!couponInfo?.id
  const handleChangeCoupon = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const noSpaces = value.replace(/\s/g, '')
    setCoupon(noSpaces)
  }
  const handleApplyCoupon = async () => {
    try {
      const res = await applyCoupon(coupon)
      if (res.success) {
        updateCoupon(res.data, coupon)

        setMsg(
          `쿠폰을 적용해서 ${formatWon(discountCost(context.books, res.data))} 할인 받았어요!`
        )
      } else {
        setMsg('쿠폰 적용에 실패했습니다.')
      }
    } catch (error) {
      if (isCustomApiError(error)) {
        if (error.getCode() === 40415) {
          setMsg('쿠폰 코드를 다시 확인해주세요.')
        } else {
          setMsg(error.getMessage())
        }
      } else {
        setMsg('쿠폰 적용에 실패했습니다.')
      }
    }
  }

  {
    /* strinVYOE6 */
  }

  useEffect(() => {
    if (couponInfo) {
      setCoupon(couponInfo.code)
      setMsg(
        `쿠폰을 적용해서 ${formatWon(discountCost(context.books, couponInfo))} 할인 받았어요!`
      )
    }
  }, [couponInfo, context.books])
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
            onChange={handleChangeCoupon}
            placeholder="쿠폰 코드"
            disabled={aleadyApplied}
          />
          <Button
            size="md"
            disabled={coupon.length < 10 || aleadyApplied}
            onClick={handleApplyCoupon}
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
