'use client'

import { useMutation } from '@tanstack/react-query'
import clsx from 'clsx'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { postOrder } from '@/api/order'
import { BookInCart } from '@/app/(nonRoot)/apply/_components'
import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'
import { useBookCost } from '@/app/(nonRoot)/apply/_hooks/useBookCost'
import type {
  ApplyStep,
  ApplySteps,
  ApplyTerms,
} from '@/app/(nonRoot)/apply/_types/funnel'
import { hasNonDropBooks } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import orderCheck from '@/assets/images/order/orderCheck.svg'
import type { OrderRequest, OrderResponse } from '@/types/api/order'
import { isPromotion } from '@/utils'
import { Button, Confirm, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import { debounce } from 'lodash'

interface ShippingInfo {
  recipient: string
  phone: string
  email: string
  address: string
  addressDetail: string
  region_1depth_name: string
  region_2depth_name: string
  region_3depth_name: string
  region_4depth_name: string
  longitude: number
  latitude: number
  request: string
  coupon: string
}

interface Terms {
  applyTerms1: boolean
  applyTerms2: boolean
  applyTerms3: boolean
  applyTerms4: boolean
}

interface CouponInfo {
  id: number
  name: string
  description: string
  type: 'PERCENTAGE' | 'AMOUNT' | 'DELIVERY_PRICE_FREE'
  discount_price: number
  discount_percent: number
  expiration_date: string
}

interface Step2Context extends ShippingInfo {
  // Add any other necessary properties for Step2
}

interface Step3Context extends Step2Context {
  terms: ApplyTerms
  couponInfo?: CouponInfo
}

interface PurchaseProps {
  isDropdownOpen: boolean
  setIsDropdownOpen: (value: boolean) => void
}

const defaultShippingInfo: ShippingInfo = {
  recipient: '',
  phone: '',
  email: '',
  address: '',
  addressDetail: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  longitude: 0,
  latitude: 0,
  request: '',
  coupon: '',
}

const defaultTerms: Terms = {
  applyTerms1: false,
  applyTerms2: false,
  applyTerms3: false,
  applyTerms4: false,
}

const isStep2 = (
  context: ApplySteps[ApplyStep]
): context is ApplySteps['Step2'] => {
  return 'shippingInfo' in context
}

const isStep3 = (
  context: ApplySteps[ApplyStep]
): context is ApplySteps['Step3'] => {
  return 'terms' in context
}

const Purchase = ({ isDropdownOpen, setIsDropdownOpen }: PurchaseProps) => {
  const { step, context, setStep } = useApplyFunnel()
  const { books = [] } = context
  const shippingInfo =
    isStep2(context) || isStep3(context)
      ? context.shippingInfo
      : defaultShippingInfo
  const terms = isStep3(context) ? context.terms : defaultTerms
  const couponInfo = isStep3(context) ? context.couponInfo : null

  const { openModal, closeModal } = useModal()
  const { discountCost, finalCost } = useBookCost({
    books,
    couponInfo,
  })
  const router = useRouter()

  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')

  useEffect(() => {
    if (transitionState === 'exiting') return

    setTransitionState('entering')
    const timeout = setTimeout(() => setTransitionState('entered'), 100)

    return () => clearTimeout(timeout)
  }, [step])

  useEffect(() => {
    const handleResize = debounce(() => {
      if (window.innerWidth >= 1024) {
        setIsDropdownOpen(false)
      }
    }, 300)

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      handleResize.cancel()
    }
  }, [])

  const orderMutation = useMutation<OrderResponse, unknown, OrderRequest>({
    mutationFn: (orderRequest) => postOrder(orderRequest),
    onSuccess: (response) => {
      if (response?.success && response.data?.order_number) {
        router.push(
          `/apply/success?order=${response.data.order_number}&name=${shippingInfo?.recipient}`
        )
      } else {
        throw new Error('올바른 응답이 아닙니다.')
      }
    },
    onError: (error) => {
      closeModal()

      let errorMessage: string = '알 수 없는 오류가 발생했습니다.'

      if (error instanceof Error) {
        errorMessage = error.message
      } else if (
        typeof error === 'object' &&
        error !== null &&
        'error' in error &&
        typeof error.error === 'object' &&
        error.error !== null
      ) {
        const { error: errObj } = error

        if (
          'fields' in errObj &&
          typeof errObj.fields === 'object' &&
          errObj.fields !== null
        ) {
          const fieldMessages = Object.values(errObj.fields)
            .flat()
            .filter((msg) => typeof msg === 'string') as string[]

          if (fieldMessages.length > 0) {
            errorMessage = fieldMessages[0]
          }
        }

        if (
          !errorMessage ||
          errorMessage === '알 수 없는 오류가 발생했습니다.'
        ) {
          if ('message' in errObj && typeof errObj.message === 'string') {
            errorMessage = errObj.message
          }
        }
      }

      openModal(
        <div className="flex w-full flex-col">
          <div className="pt-6 text-center text-lg font-bold text-black">
            오류 발생
          </div>
          <div className="mt-4 h-[1px] w-full bg-gray-300" />
          <p className="whitespace-pre-line px-6 py-8 text-center text-red-500">
            {errorMessage}
          </p>
          <div className="flex gap-2 px-6 pb-6">
            <Button
              variant="primary"
              size="lg"
              className="w-full flex-1"
              onClick={closeModal}
            >
              닫기
            </Button>
          </div>
        </div>
      )
    },
  })

  const apply = async () => {
    if (!shippingInfo) return

    const orderRequest: OrderRequest = {
      documents: books.map((book) => ({
        name: book.name,
        request: '',
        page_prediction: book.pages ?? 0,
        recovery_option: book.restoreOption?.toUpperCase() as
          | 'DISCARD'
          | 'RAW'
          | 'SPRING',
      })),
      delivery_info: {
        receiver_name: shippingInfo.recipient,
        phone_number: shippingInfo.phone.replace(/-/g, ''),
        email: shippingInfo.email,
        request: shippingInfo.request,
        address: {
          address_name: shippingInfo.address,
          region_1depth_name: shippingInfo.region_1depth_name,
          region_2depth_name: shippingInfo.region_2depth_name,
          region_3depth_name: shippingInfo.region_3depth_name,
          region_4depth_name: shippingInfo.region_4depth_name,
          address_detail: shippingInfo.addressDetail,
          longitude: shippingInfo.longitude,
          latitude: shippingInfo.latitude,
        },
      },
      coupon_id: couponInfo?.id,
    }

    orderMutation.mutate(orderRequest)
  }

  const isValidEmail = (email: string): boolean => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const isButtonDisabled = () => {
    if (books.length === 0) return true

    if (step === 'Step3') {
      return !(
        terms?.applyTerms1 &&
        terms?.applyTerms2 &&
        terms?.applyTerms3 &&
        terms?.applyTerms4
      )
    }

    if (step === 'Step2') {
      if (isPromotion()) {
        return !(
          shippingInfo?.recipient &&
          shippingInfo?.phone &&
          shippingInfo?.email &&
          isValidEmail(shippingInfo?.email)
        )
      }
      if (hasNonDropBooks(books)) {
        return !(
          shippingInfo?.recipient &&
          shippingInfo?.phone &&
          shippingInfo?.email &&
          isValidEmail(shippingInfo?.email) &&
          shippingInfo?.address &&
          shippingInfo?.addressDetail
        )
      }
      return !(
        shippingInfo?.recipient &&
        shippingInfo?.phone &&
        shippingInfo?.email &&
        isValidEmail(shippingInfo?.email)
      )
    }
    return false
  }

  return (
    <div
      className={clsx(
        'z-40 flex w-full flex-col gap-6 rounded-t-3xl bg-white',
        'px-4 pb-8 pt-5 lg:p-8',
        'lg:static lg:shadow-none',
        'shadow-[0_-2px_12px_rgba(0,0,0,0.1)]',
        '[touch-action:none]',
        'h-full overflow-hidden lg:rounded-b-3xl',
        isDropdownOpen ? 'max-h-[75vh]' : ''
      )}
    >
      <div
        className={clsx(
          'flex items-center justify-between',
          'px-3 font-bold lg:pb-4',
          isDropdownOpen
            ? 'border-b border-black-200 pb-4'
            : 'lg:border-b lg:border-black-200 lg:pb-4'
        )}
      >
        <h2 className="h3">예상 총 금액</h2>
        <div className="flex items-center gap-2">
          <p className="text-blue-primary h2">{formatWon(finalCost)}</p>
          <button
            className="block lg:hidden"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={clsx(
                'h-6 w-6 transition-transform duration-200',
                isDropdownOpen && 'rotate-180'
              )}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={clsx(
          'flex w-full rounded-lg bg-black-100 px-4 py-3 text-black-600 opacity-70 btn2',
          isDropdownOpen ? 'block' : 'hidden lg:block'
        )}
      >
        <span className="flex flex-row items-center justify-start gap-2">
          <Icon id="warning-1-circle" width={24} height={24} />
          권당 기본재단비 1,000원이 책정돼요
        </span>
      </div>

      {books.length > 0 ? (
        <div
          className={clsx(
            'w-full rounded-xl bg-blue-secondary',
            'p-4 md:p-6 lg:p-8',
            'lg:block',
            isDropdownOpen ? 'block' : 'hidden'
          )}
        >
          <div className="flex max-h-[20vh] w-full overflow-y-auto lg:max-h-full">
            <ul className="flex w-full list-none flex-col gap-2 p-0">
              {books.map((book) => (
                <li key={book.id}>
                  <BookInCart {...book} />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between px-2 pt-4 btn2 lg:pt-6">
            <p>배송비</p>
            <p>
              {hasNonDropBooks(books) ? (
                isPromotion() ? (
                  <span className="text-blue-primary">
                    <del className="text-black">{formatWon(3000)}</del>{' '}
                    {formatWon(0)}
                  </span>
                ) : (
                  formatWon(3000)
                )
              ) : (
                <span className="text-blue-primary">
                  <del className="text-black">{formatWon(3000)}</del>{' '}
                  {formatWon(0)}
                </span>
              )}
            </p>
          </div>

          {couponInfo && (
            <div className="flex items-center justify-between px-2 pt-6">
              <span className="flex flex-row items-center gap-1 font-semibold btn2">
                {couponInfo.name}
                <button
                  onClick={() => {
                    setStep(step, {
                      ...context,
                      couponInfo: undefined,
                      shippingInfo: shippingInfo
                        ? {
                            ...shippingInfo,
                            coupon: '',
                          }
                        : {
                            recipient: '',
                            phone: '',
                            email: '',
                            address: '',
                            addressDetail: '',
                            region_1depth_name: '',
                            region_2depth_name: '',
                            region_3depth_name: '',
                            region_4depth_name: '',
                            longitude: 0,
                            latitude: 0,
                            request: '',
                            coupon: '',
                          },
                    })
                  }}
                >
                  <Icon
                    id="close"
                    width={14}
                    height={14}
                    className="text-black"
                  />
                </button>
              </span>
              <p className="flex flex-row items-center gap-1 text-blue-primary">
                <Icon
                  id="sale"
                  className="text-blue-primary"
                  width={16}
                  height={16}
                />
                <span className="flex font-bold caption1">
                  {formatWon(discountCost)} 절약
                </span>
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex w-full flex-row items-center justify-center gap-2 py-12 text-black-400 btn1">
          <Icon id="cart1" width={24} height={24} />
          아직 담긴 상품이 없어요!
        </div>
      )}

      <Button
        size={'lg'}
        className="w-full"
        variant="primary"
        disabled={isButtonDisabled()}
        onClick={() => {
          if (isDropdownOpen) {
            setIsDropdownOpen(false)
          }
          if (step === 'Step1' || step === 'Step2') {
            setStep(step === 'Step1' ? 'Step2' : 'Step3', {
              ...context,
              ...(step === 'Step1' && {
                shippingInfo: {
                  recipient: '',
                  phone: '',
                  email: '',
                  address: '',
                  addressDetail: '',
                  region_1depth_name: '',
                  region_2depth_name: '',
                  region_3depth_name: '',
                  region_4depth_name: '',
                  longitude: 0,
                  latitude: 0,
                  request: '',
                  coupon: '',
                },
              }),
              ...(step === 'Step2' && {
                terms: {
                  applyTerms1: false,
                  applyTerms2: false,
                  applyTerms3: false,
                  applyTerms4: false,
                },
              }),
            })
          } else if (step === 'Step3') {
            openModal(
              <Confirm title="신청하기">
                <div className="flex w-full flex-col items-center gap-6">
                  <Image
                    src={orderCheck}
                    alt="orderCheck"
                    width={72}
                    height={72}
                  />

                  <p className="text-center text-gray-900 h3">
                    해당 주문을 신청할까요?
                  </p>
                  <p className="text-center text-gray-500 body2">
                    주문목록을 확인하고, 신청해주세요.
                  </p>

                  <div className="flex w-full gap-3">
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={closeModal}
                      className="flex-1"
                    >
                      닫기
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      className="flex-1"
                      onClick={async () => {
                        closeModal()
                        apply()
                      }}
                    >
                      신청하기
                    </Button>
                  </div>
                </div>
              </Confirm>
            )
          }
        }}
      >
        {step === 'Step3' ? '신청하기' : '다음'}
      </Button>
    </div>
  )
}

export default Purchase
