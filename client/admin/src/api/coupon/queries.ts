import { useQuery } from '@tanstack/react-query'
import type {
  CouponOverviewsParams,
  IssuedCouponOverviewsParams,
  UsedCouponOverviewsParams,
} from '.'
import {
  couponKeys,
  getCouponOverviews,
  getIssuedCouponOverviews,
  getUsedCouponOverviews,
} from '.'

// 관리자 사용 쿠폰 요약 정보 조회
export const useGetUsedCouponOverviews = (
  params: UsedCouponOverviewsParams
) => {
  return useQuery({
    queryKey: couponKeys.used(params),
    queryFn: () => getUsedCouponOverviews(params),
  })
}

// 관리자 쿠폰 템플릿 요약 정보 조회
export const useGetCouponOverviews = (params: CouponOverviewsParams) => {
  return useQuery({
    queryKey: couponKeys.overview(params),
    queryFn: () => getCouponOverviews(params),
  })
}

// 관리자 쿠폰 템플릿 발급 요약 정보 조회
export const useGetIssuedCouponOverviews = (
  params: IssuedCouponOverviewsParams
) => {
  return useQuery({
    queryKey: couponKeys.issued(params),
    queryFn: () => getIssuedCouponOverviews(params),
  })
}
