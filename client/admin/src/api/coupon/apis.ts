import { httpInstance } from '@tookscan/config'
import type { Common } from '@tookscan/types'
import type {
  Coupon,
  CouponOverviewsParams,
  CouponOverviewsRes,
  CouponTemplateDetail,
  IssuedCouponOverviewsParams,
  IssuedCouponOverviewsRes,
  UsedCouponOverviewsParams,
  UsedCouponOverviewsRes,
} from '.'

// 관리자 쿠폰 등록
export const postCoupon = async (coupon: Coupon): Promise<Common<Coupon>> => {
  const response = await httpInstance.post('admins/coupons', {
    json: coupon,
  })
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

// 관리자 쿠폰 템플릿 상세 조회
export const getCouponTemplateDetail = async (
  id: string
): Promise<Common<CouponTemplateDetail>> => {
  const response = await httpInstance.get(
    `admins/coupon-templates/${id}/details`
  )
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

// 관리자 사용 쿠폰 요약 정보 조회
export const getUsedCouponOverviews = async (
  params: UsedCouponOverviewsParams
): Promise<Common<UsedCouponOverviewsRes>> => {
  const response = await httpInstance.get(
    `admins/coupon-templates/${params.id}/used-coupons/overviews`,
    {
      searchParams: {
        ...(params.search && { search: params.search }),
        ...(params.searchType &&
          params.searchType !== 'all' && { 'search-type': params.searchType }),
        ...(params.page && { page: params.page }),
        ...(params.size && { size: params.size }),
      },
    }
  )
  return response.json()
}

// 관리자 쿠폰 템플릿 요약 정보 조회
export const getIssuedCouponOverviews = async (
  params: IssuedCouponOverviewsParams
): Promise<Common<IssuedCouponOverviewsRes>> => {
  const response = await httpInstance.get(
    `admins/coupon-templates/${params.id}/issued-coupons/overviews`,
    {
      searchParams: {
        ...(params.page && { page: params.page }),
        ...(params.size && { size: params.size }),
      },
    }
  )
  return response.json()
}

// 관리자 쿠폰 템플릿 요약 정보 조회
export const getCouponOverviews = async (
  params: CouponOverviewsParams
): Promise<Common<CouponOverviewsRes>> => {
  const response = await httpInstance.get('admins/coupon-templates/overviews', {
    searchParams: {
      ...(params.page && { page: params.page }),
      ...(params.size && { size: params.size }),
      ...(params.status && { status: params.status }),
      ...(params.format && { format: params.format }),
      ...(params.type && { type: params.type }),
    },
  })
  return response.json()
}

// 쿠폰 템플릿 삭제
export const deleteCouponTemplate = async (
  id: string
): Promise<Common<null>> => {
  const response = await httpInstance.delete(`admins/coupon-templates/${id}`)
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

// 사용 쿠폰 엑셀 다운로드
export const downloadUsedCouponExcel = async (id: string): Promise<Blob> => {
  const response = await httpInstance.post(
    `admins/coupon-templates/${id}/used-coupons/export`
  )
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.blob()
}

// 발행 쿠폰 엑셀 다운로드
export const downloadIssuedCouponExcel = async (id: string): Promise<Blob> => {
  const response = await httpInstance.post(
    `admins/coupon-templates/${id}/issued-coupons/export`
  )
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.blob()
}
