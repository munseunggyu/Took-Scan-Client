import type { ReactNode } from 'react'

export interface LayoutProps {
  children: ReactNode
}

export interface SearchType {
  page: number
  size: number
  searchQuery?: string
  startDate?: string
  endDate?: string
  searchType?: string
}

export type Direction = 'DESC' | 'ASC'
