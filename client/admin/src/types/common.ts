import type { ReactNode } from 'react'

export interface LayoutProps {
  children: ReactNode
}

export interface SearchType {
  page: number
  size: number
  search?: string
  startDate?: string
  endDate?: string
  searchType?: string
}
