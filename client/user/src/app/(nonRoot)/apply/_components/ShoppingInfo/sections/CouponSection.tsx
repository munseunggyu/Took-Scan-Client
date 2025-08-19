'use client'

import { useApplyCoupon } from '@/api'
import { AppliedCoupon } from '@/components'
import type { Coupon } from '@/types/order'
import { couponDiscountMessage } from '@/utils'
import { Button, InputField } from '@tookscan/components'
import clsx from 'clsx'
import { useEffect, useState } from 'react'

interface Props {
  handleChangeCoupon: (coupon: Coupon | undefined) => void
  coupon?: Coupon
}
export function CouponSection({ handleChangeCoupon, coupon }: Props) {
  const [couponCode, setCouponCode] = useState('')
  const [msg, setMsg] = useState('')

  const aleadyApplied = !!coupon?.id

  const { mutate: applyCoupon } = useApplyCoupon({
    onSuccess: (data) => {
      handleChangeCoupon(data.data)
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
    if (coupon?.type) {
      setCouponCode(couponCode)
      setMsg(
        couponDiscountMessage(
          coupon?.type,
          coupon?.discount_price,
          coupon?.discount_percent
        )
      )
    }
  }, [coupon?.type, coupon?.discount_price, coupon?.discount_percent])
  return (
    <div className="space-y-1 rounded-xl bg-white">
      {aleadyApplied ? (
        <AppliedCoupon
          name={coupon?.name}
          description={coupon?.description}
          start_date={coupon?.start_date}
          end_date={coupon?.end_date}
          discountMessage={msg}
          handleRemoveCoupon={() => {
            handleChangeCoupon(undefined)
            setMsg('')
            setCouponCode('')
          }}
        />
      ) : (
        <div className="space-y-2">
          <div className="space-y-[2px]">
            <strong className="h3 text-text-normal">할인 쿠폰</strong>
            <p className="text-text-alternative caption1">
              쿠폰코드를 입력하면 즉시 할인혜택이 적용됩니다.
            </p>
          </div>
          <div className="flex w-full flex-row gap-2">
            <InputField
              type="text"
              className="max-w-full"
              value={couponCode}
              onChange={(e) => {
                const value = e.target.value
                const noSpaces = value.replace(/\s/g, '')
                if (noSpaces.length > 10) {
                  return
                }
                setCouponCode(noSpaces)
              }}
              placeholder="쿠폰 코드"
              disabled={aleadyApplied}
            />
            <Button
              size="md"
              disabled={aleadyApplied}
              onClick={() => applyCoupon(couponCode)}
              className="h-[50px] min-w-[104px]"
              variant="secondary"
            >
              <p className="btn1">확인</p>
            </Button>
          </div>
        </div>
      )}

      {!aleadyApplied && (
        <p
          className={clsx(
            'caption1 mt-[-4px]',
            aleadyApplied ? 'text-blue-primary' : 'text-error'
          )}
        >
          {msg ? msg : '\u00A0'}
        </p>
      )}
    </div>
  )
}
