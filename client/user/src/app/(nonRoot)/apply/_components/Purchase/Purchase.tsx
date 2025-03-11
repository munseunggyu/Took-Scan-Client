'use client'

import { useMutation } from '@tanstack/react-query'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { fetchTerms } from '@/api'
import { postOrder } from '@/api/order'
import { BookInCart } from '@/app/(nonRoot)/apply/_components'
import { useApplyContext } from '@/app/(nonRoot)/apply/_contexts/ApplyContext'
import { hasNonDropBooks } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import orderCheck from '@/assets/images/order/orderCheck.svg'

import { useBookCost } from '@/app/(nonRoot)/apply/_hooks/useBookCost'
import type { OrderRequest, OrderResponse } from '@/types/api/order'
import { isPromotion } from '@/utils'
import { useQuery } from '@tanstack/react-query'
import { Button, Confirm, Icon } from '@tookscan/components'
import { useAuth, useModal } from '@tookscan/hooks'
import { TermsType, type Term } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import Image from 'next/image'

interface PurchaseProps {
  handleNextPage: () => void
  handlePrevPage: () => void
  isDropdownOpen: boolean
  setIsDropdownOpen: (open: boolean) => void
}

const Purchase = ({
  handleNextPage,
  isDropdownOpen,
  setIsDropdownOpen,
}: PurchaseProps) => {
  const {
    books,
    pageIndex,
    terms,
    setTerms,
    ignoreBeforeUnload,
    shippingInfo,
    setShippingInfo,
    couponInfo,
    setCouponInfo,
  } = useApplyContext()
  const { isLogin } = useAuth()
  const { discountCost, finalCost } = useBookCost({
    books,
    couponInfo,
  })
  const router = useRouter()
  const { openModal, closeModal } = useModal()
  const [isTermsLoaded, setIsTermsLoaded] = useState(false)

  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')

  useEffect(() => {
    if (transitionState === 'exiting') return

    setTransitionState('entering')
    const timeout = setTimeout(() => setTransitionState('entered'), 100)

    return () => clearTimeout(timeout)
  }, [pageIndex])

  // 책 리스트 펼침/접힘 상태 (모바일에서만 사용)
  // const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  // Bottom Sheet 드래그 상태 (모바일)
  // const [touchStartY, setTouchStartY] = useState<number | null>(null)
  // const [translateY, setTranslateY] = useState(0)

  // 약관 데이터 불러오기
  const { data: termsData } = useQuery<Term[], Error>({
    queryKey: ['scanTerms'],
    queryFn: () => fetchTerms(TermsType.SCAN),
  })

  // 약관 데이터가 로드될 때 적용
  useEffect(() => {
    if (termsData) {
      const requiredTerms = termsData
        .filter((term: Term) => term.is_required)
        .reduce((acc: Record<number, boolean>, term: Term) => {
          acc[term.id] = false
          return acc
        }, {})

      setTerms((prev) => ({ ...prev, ...requiredTerms }))
      setIsTermsLoaded(true)
    }
  }, [termsData, setTerms])

  // react-query 뮤테이션
  const orderMutation = useMutation<OrderResponse, unknown, OrderRequest>({
    mutationFn: (orderRequest) => postOrder(orderRequest, isLogin),
    onSuccess: (response) => {
      if (response?.success && response.data?.order_number) {
        ignoreBeforeUnload.current = true
        router.push(
          `/apply/success?order=${response.data.order_number}&name=${shippingInfo.recipient}`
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

  // 주문 요청 함수
  const apply = async () => {
    const orderRequest: OrderRequest = {
      documents: books.map((book) => ({
        name: book.name,
        request: '',
        page_prediction: book.pages ?? 0,
        recovery_option: book.restoreOption.toUpperCase() as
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

  // 버튼 비활성화 로직
  const isButtonDisabled = () => {
    if (!isTermsLoaded) return true
    if (books.length === 0) return true

    if (pageIndex === 2) {
      const requiredTermsAccepted = (termsData ?? []).every(
        (term) => !term.is_required || terms[term.id]
      )
      return !requiredTermsAccepted
    }

    if (pageIndex === 1) {
      if (hasNonDropBooks(books)) {
        return !(
          shippingInfo.recipient &&
          shippingInfo.phone &&
          shippingInfo.email &&
          isValidEmail(shippingInfo.email) &&
          shippingInfo.address &&
          shippingInfo.addressDetail
        )
      }
      return !(
        shippingInfo.recipient &&
        shippingInfo.phone &&
        shippingInfo.email &&
        isValidEmail(shippingInfo.email)
      )
    }

    return false
  }

  const isValidEmail = (email: string): boolean => {
    return /\S+@\S+\.\S+/.test(email)
  }

  // =======================
  // 터치 드래그 이벤트
  // =======================
  // const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
  //   setTouchStartY(e.touches[0].clientY)
  // }

  // const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
  //   if (!touchStartY) return

  //   const currentY = e.touches[0].clientY
  //   const deltaY = currentY - touchStartY

  //   if (deltaY < 0) {
  //     // 위로 드래그하면 책 리스트 펼치기
  //     setIsDropdownOpen(true)
  //     setTranslateY(0)
  //   } else {
  //     // 아래로 드래그 시 translateY 증가
  //     setTranslateY(Math.min(deltaY, 300))
  //   }
  // }

  // const handleTouchEnd = () => {
  //   if (translateY > 150) {
  //     // 150px 이상 내리면 책 리스트 닫히고 Bottom Sheet 닫힘
  //     setIsDropdownOpen(false)
  //   }
  //   setTranslateY(0)

  //   setTouchStartY(null)
  // }

  return (
    <div
      className={clsx(
        'z-40 flex w-full flex-col gap-6 rounded-t-3xl bg-white',

        'p-8',
        'lg:static lg:shadow-none',
        // 모바일에서 그림자
        'shadow-[0_-2px_12px_rgba(0,0,0,0.1)]',
        // 터치 스크롤 해제
        '[touch-action:none]',
        'overflow-hidden rounded-b-3xl'
      )}
      // onTouchStart={handleTouchStart}
      // onTouchMove={handleTouchMove}
      // onTouchEnd={handleTouchEnd}
      // style={{
      //   transform: `translateY(${translateY}px)`,
      //   transition: touchStartY ? 'none' : 'transform 0.2s ease-out',
      // }}
    >
      {/* 드래그 바 (시각적) - 상단에 작은 막대 표시 */}
      <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-gray-300 lg:hidden" />

      {/* 상단 영역: 총 금액, 드롭다운 토글 버튼 */}
      <div
        className={clsx(
          'flex items-center justify-between border-b border-black-200',
          'pb-6 font-bold'
        )}
      >
        <h2 className="h3">예상 총 금액</h2>
        <div className="flex items-center gap-2">
          <p className="text-blue-primary h2">{formatWon(finalCost)}</p>
          {/* 모바일: 책 목록 펼침/접힘 토글 */}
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

      {/* 모바일에서만 책 리스트를 토글 (isDropdownOpen) */}
      <div
        className={clsx(
          'w-full rounded-xl bg-blue-secondary',
          // 패딩 줄임
          'p-8',
          'lg:block',
          isDropdownOpen ? 'block' : 'hidden'
        )}
      >
        <ul className="flex list-none flex-col gap-2 p-0">
          {books.map((book) => (
            <li key={book.id}>
              <BookInCart {...book} />
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between px-2 pt-6">
          <p className="font-semibold btn2">배송비</p>
          <p>
            {hasNonDropBooks(books) ? (
              isPromotion() ? (
                <span className="text-blue-primary caption1">
                  <del className="text-black caption1">{formatWon(3000)}</del>{' '}
                  {formatWon(0)}
                </span>
              ) : (
                formatWon(3000)
              )
            ) : (
              <span className="text-blue-primary caption1">
                <del className="text-black caption1">{formatWon(3000)}</del>{' '}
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
                  setCouponInfo(null)
                  setShippingInfo((prev) => ({
                    ...prev,
                    coupon: '',
                  }))
                }}
              >
                {' '}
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
                id="sad"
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

      {/* 하단 버튼: 사이즈 md로 줄이기 */}
      <Button
        size="lg"
        className="mt-2 w-full"
        variant="primary"
        disabled={isButtonDisabled()}
        onClick={() => {
          if (isDropdownOpen) {
            setIsDropdownOpen(false)
          }
          if (pageIndex === 0 || pageIndex === 1) {
            handleNextPage()
          } else if (pageIndex === 2) {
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
        {pageIndex === 2 ? '신청하기' : '다음'}
      </Button>
    </div>
  )
}

export default Purchase
