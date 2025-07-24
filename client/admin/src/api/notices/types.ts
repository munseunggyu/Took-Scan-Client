export type CreateNoticeReqType = {
  title: string
  content: string
  is_public: boolean
}

export type NoticeDetailRes = {
  id: string
  title: string
  content: string
  is_public: boolean
  view_count: number
  created_at: string
  updated_at: string
}
