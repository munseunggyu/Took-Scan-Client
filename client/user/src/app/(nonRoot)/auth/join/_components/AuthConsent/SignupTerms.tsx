'use client'

import { CheckButton, Icon } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import { type Term } from '@tookscan/types'
import clsx from 'clsx'
import type { Dispatch, SetStateAction } from 'react'
import { useState } from 'react'
import { ConsentItem } from '.'
import type { AgreementState } from '../../_context/JoinContext'

interface Props {
  allChecked: boolean
  setAgreement: Dispatch<SetStateAction<AgreementState>>
  agreement: AgreementState
  additionalTerm: Term
  joinTerms: Term[]
  disabled?: boolean
}

const SignupTerms = ({
  allChecked,
  setAgreement,
  agreement,
  additionalTerm,
  joinTerms,
  disabled = false,
}: Props) => {
  const [isOpen, setIsOpen] = useState(true)
  const optionalTerms = ['email', 'sms'] as const

  const isAnyOptionalChecked = optionalTerms.some(
    (id) => agreement[id]?.checked,
  )

  const allTerms: Term[] = [...joinTerms, additionalTerm]
  const { isLargeScreen } = useIsMobile()

  const buttonSize = isLargeScreen ? 'lg' : 'sm'
  return (
    <div>
      {/* 전체 동의 버튼 */}
      <div className="mt-8 flex items-center">
        <CheckButton
          size={buttonSize}
          isChecked={allChecked}
          disabled={disabled}
          onClick={() => {
            if (disabled) return
            setAgreement((prev: AgreementState): AgreementState => {
              const shouldCheckAll = !allChecked
              const updated: AgreementState = { ...prev }

              allTerms.forEach((term) => {
                updated[term.id] = {
                  required: term.is_required || false,
                  checked: shouldCheckAll,
                }
              })
              optionalTerms.forEach((id) => {
                updated[id] = { required: false, checked: shouldCheckAll }
              })

              return updated
            })
          }}
        />
        <span
          className="ml-2 flex w-full cursor-pointer items-center text-text-normal btn1"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          툭스캔 약관 전체 동의
          <Icon
            id="arrow"
            className={clsx(
              'ml-auto text-text-alternative transition-transform',
              isOpen ? 'rotate-180' : 'rotate-0',
              isLargeScreen ? 'h-6 w-6' : 'h-4 w-4',
            )}
          />
        </span>
      </div>

      {isOpen && (
        <>
          {/* 구분선 */}
          <div className="mt-2 h-[1px] w-full bg-black-100" />
          <div className="mt-2 flex flex-col gap-2">
            {joinTerms.map((term) => (
              <ConsentItem
                key={term.id}
                term={term}
                disabled={disabled}
              />
            ))}

            <ConsentItem
              key={additionalTerm.id}
              term={additionalTerm}
              isChecked={isAnyOptionalChecked}
              disabled={disabled}
              onClick={() => {
                if (disabled) return
                const newState = !isAnyOptionalChecked
                setAgreement((prev: AgreementState) => {
                  const updated = { ...prev }

                  updated['privacy'] = { required: false, checked: newState }
                  optionalTerms.forEach((id) => {
                    updated[id] = { required: false, checked: newState }
                  })

                  return updated
                })
              }}
            />
          </div>
          <div className="mt-1 px-6">
            <div className="flex items-center gap-x-4">
              {optionalTerms.map((id) => (
                <div key={id} className="flex items-center gap-x-2">
                  <div className="size-[16px] lg:size-[24px]">
                    <CheckButton
                      size={buttonSize}
                      isChecked={agreement[id]?.checked ?? false}
                      disabled={disabled}
                      onClick={() => {
                        if (disabled) return
                        setAgreement((prev: AgreementState) => {
                          const updated = { ...prev }
                          const newState = !prev[id]?.checked

                          updated[id] = { required: false, checked: newState }
                          updated['privacy'] = {
                            required: false,
                            checked: optionalTerms.some(
                              (t) => updated[t]?.checked,
                            ),
                          }

                          return updated
                        })
                      }}
                    />
                  </div>
                  <span className="text-text-alternative caption1">
                    {id.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-1 text-text-alternative caption1">
              툭스캔의 이벤트를 가장 빠르게 받아볼 수 있어요!
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default SignupTerms
