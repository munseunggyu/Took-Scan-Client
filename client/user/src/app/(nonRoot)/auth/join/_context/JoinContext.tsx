'use client'

import type { Dispatch, ReactNode, SetStateAction } from 'react'
import { createContext, useContext, useState } from 'react'

export interface AgreementItem {
  required: boolean
  checked: boolean
}

export interface AgreementState {
  [key: string]: AgreementItem
}

export interface userInfoType {
  username: string
  phone: string
  serialId: string
  password: string
  confirmPassword: string
}

interface JoinContextType {
  step: number
  setStep: (step: number) => void
  userInfo: userInfoType
  setUserInfo: (userInfo: userInfoType) => void
  agreement: AgreementState
  setAgreement: Dispatch<SetStateAction<AgreementState>>
}

const JoinContext = createContext<JoinContextType | undefined>(undefined)

export const JoinProvider = ({ children }: { children: ReactNode }) => {
  const [step, setStep] = useState(1)
  const [userInfo, setUserInfo] = useState({
    username: '',
    phone: '',
    serialId: '',
    password: '',
    confirmPassword: '',
  })

  const [agreement, setAgreement] = useState<AgreementState>({})

  return (
    <JoinContext.Provider
      value={{
        step,
        setStep,
        userInfo,
        setUserInfo,
        agreement,
        setAgreement,
      }}
    >
      {children}
    </JoinContext.Provider>
  )
}

export const useJoinContext = () => {
  const context = useContext(JoinContext)
  if (!context) {
    throw new Error('useJoinContext must be used within an JoinProvider')
  }
  return context
}
