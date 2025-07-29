import { useMutation } from '@tanstack/react-query'
import { postCoupon } from '.'

export const usePostCoupon = () => {
  return useMutation({
    mutationFn: postCoupon,
  })
}
