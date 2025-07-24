import type { NoticeSearchParams } from '@/types/api/notices'
import { useQuery } from '@tanstack/react-query'
import { getNoticeDetail, getNoticeOverviews } from './apis'
import { noticeKeys } from './keys'

export const useGetNoticeOverviews = (params: NoticeSearchParams) => {
  return useQuery({
    queryKey: noticeKeys.list(params),
    queryFn: () => getNoticeOverviews(params),
  })
}

export const useGetNoticeDetail = (noticeId: string) => {
  return useQuery({
    queryKey: noticeKeys.detail(noticeId),
    queryFn: () => getNoticeDetail(noticeId),
    enabled: !!noticeId, // Only fetch if noticeId is provided
  })
}
