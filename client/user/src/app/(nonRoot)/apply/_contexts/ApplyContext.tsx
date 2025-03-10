import type { Coupon } from '@/types'
import type { Books, ShippingInfo } from '@/types/book'
import { initialShippingInfo } from '@/types/book'
import type { ReactNode } from 'react'
import { createContext, useContext, useRef, useState } from 'react'

interface ApplyContextType {
  pageIndex: number
  setPageIndex: React.Dispatch<React.SetStateAction<number>>
  books: Books[]
  setBooks: React.Dispatch<React.SetStateAction<Books[]>>
  shippingInfo: ShippingInfo
  setShippingInfo: React.Dispatch<React.SetStateAction<ShippingInfo>>
  couponInfo: Coupon | null
  setCouponInfo: React.Dispatch<React.SetStateAction<Coupon | null>>
  updateShippingAddress: (addressData: Partial<ShippingInfo>) => void
  terms: Record<number, boolean>
  setTerms: React.Dispatch<React.SetStateAction<Record<number, boolean>>>
  ignoreBeforeUnload: React.MutableRefObject<boolean>
  isDropdownOpen: boolean
  setIsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const ApplyContext = createContext<ApplyContextType | undefined>(undefined)

export const ApplyProvider = ({ children }: { children: ReactNode }) => {
  const [pageIndex, setPageIndex] = useState<number>(0)
  const [books, setBooks] = useState<Books[]>([])
  const [shippingInfo, setShippingInfo] =
    useState<ShippingInfo>(initialShippingInfo)
  const [couponInfo, setCouponInfo] = useState<Coupon | null>(null)
  const [terms, setTerms] = useState<Record<number, boolean>>({})
  const ignoreBeforeUnload = useRef<boolean>(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const updateShippingAddress = (data: Partial<ShippingInfo>) => {
    setShippingInfo((prev) => ({ ...prev, ...data }))
  }

  return (
    <ApplyContext.Provider
      value={{
        pageIndex,
        setPageIndex,
        books,
        setBooks,
        shippingInfo,
        setShippingInfo,
        couponInfo,
        setCouponInfo,
        updateShippingAddress,
        terms,
        setTerms,
        ignoreBeforeUnload,
        isDropdownOpen,
        setIsDropdownOpen,
      }}
    >
      {children}
    </ApplyContext.Provider>
  )
}

export const useApplyContext = () => {
  const context = useContext(ApplyContext)
  if (!context) {
    throw new Error('useApplyContext must be used within an ApplyProvider')
  }
  return context
}
