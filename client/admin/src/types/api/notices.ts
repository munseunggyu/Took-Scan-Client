export interface Notice {
  id: string
  title: string
  content: string
  is_public: boolean
  view_count: number
  created_at: string
}

export interface NoticeOverViewRes {
  success: boolean
  data: {
    notices: Notice[]
    page_info: PageInfo
  }
  error: {
    code: number
    message: string
  }
}

export interface PageInfo {
  current_page: number
  page_size: number
  total_page: number
  total_item: number
}

export interface NoticeSearchParams {
  page?: number
  size?: number
  search?: string
  'search-type'?: string
  sort?: string
  direction?: 'ASC' | 'DESC'
  'start-date'?: string
  'end-date'?: string
  'is-public'?: boolean
}
