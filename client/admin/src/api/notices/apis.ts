import { httpInstance } from '@tookscan/config'
import type { NoticeOverViewRes, NoticeSearchParams } from '@/types/api/notices'

export const getNoticeOverviews = async (
  params: NoticeSearchParams
): Promise<NoticeOverViewRes> => {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })

  const response = await httpInstance.get(
    `admins/notices/overviews?${searchParams.toString()}`
  )
  return response.json()
}
