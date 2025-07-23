import { useQuery } from '@tanstack/react-query'
import { getNoticeOverviews } from './apis'
import type { NoticeSearchParams } from '@/types/api/notices'

export const noticeKeys = {
  all: ['notices'] as const,
  lists: () => [...noticeKeys.all, 'list'] as const,
  list: (filters: NoticeSearchParams) =>
    [...noticeKeys.lists(), filters] as const,
  details: () => [...noticeKeys.all, 'detail'] as const,
  detail: (id: string) => [...noticeKeys.details(), id] as const,
}

export const useGetNoticeOverviews = (params: NoticeSearchParams) => {
  return useQuery({
    queryKey: noticeKeys.list(params),
    queryFn: () => getNoticeOverviews(params),
  })
}
