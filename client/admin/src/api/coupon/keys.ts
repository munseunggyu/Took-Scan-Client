export const couponKeys = {
  all: ['coupon'] as const,
  lists: () => [...couponKeys.all, 'lists'] as const,
  detail: (id: string) => [...couponKeys.all, 'detail', id] as const,
}
