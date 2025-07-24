import type { NoticeOverViewRes, NoticeSearchParams } from '@/types/api/notices'
import { httpInstance } from '@tookscan/config'
import type { Common } from '@tookscan/types'
import type { CreateNoticeReqType, NoticeDetailRes } from './types'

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

export const getNoticeDetail = async (
  noticeId: string
): Promise<Common<NoticeDetailRes>> => {
  const response = await httpInstance.get(`admins/notices/${noticeId}/details`)
  return response.json()
}

export const createNotice = async (data: CreateNoticeReqType) => {
  const response = await httpInstance.post('admins/notices', {
    json: data,
  })
  return response.json()
}

export const updateNotice = async (
  noticeId: string,
  data: CreateNoticeReqType
) => {
  const response = await httpInstance.put(`admins/notices/${noticeId}`, {
    json: data,
  })
  return response.json()
}

export const deleteNotice = async (noticeId: string) => {
  await httpInstance.delete(`admins/notices/${noticeId}`)
}
