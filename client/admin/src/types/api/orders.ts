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
