import type {
  CouponOverviewsParams,
  IssuedCouponOverviewsParams,
  UsedCouponOverviewsParams,
} from './type'

export const couponKeys = {
  all: ['coupon'] as const,
  used: (params: Partial<UsedCouponOverviewsParams>) =>
    [...couponKeys.all, 'used', params] as const,
  issued: (params: Partial<IssuedCouponOverviewsParams>) =>
    [...couponKeys.all, 'issued', params] as const,
  overview: (params: Partial<CouponOverviewsParams>) =>
    [...couponKeys.all, 'overview', params] as const,
  templateDetail: (id: string) =>
    [...couponKeys.all, 'templateDetail', id] as const,
}
