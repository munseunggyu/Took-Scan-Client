import type { Common } from '@tookscan/types'

export type OrderBriefsRes = Common<{
  total_count: number
  apply_completed_count: number
  company_arrived_count: number
  payment_waiting_count: number
  payment_completed_count: number
  scan_waiting_count: number
  scan_in_progress_count: number
  recovery_in_progress_count: number
  post_waiting_count: number
  cancel_count: number
  as_count: number
  all_completed_count: number
}>
export type StaticSummaryRes = Common<{
  today_visitant_count: number
  today_page_view_count: number
  statistics: {
    year_month: string
    page_view_count: number
    visitant_count: number
    sign_up_count: number
    order_count: number
    sales: number
  }[]
}>
