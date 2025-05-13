'use client'

import { termsData } from '@/components'
import { CheckButton, Icon } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import { TermsType, type Term } from '@tookscan/types'
import clsx from 'clsx'
import type { ChangeEvent } from 'react'
import { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { ConsentItem } from '.'
import type { SignupFormData } from '../JoinForm'

const JOIN_TERMS: Term[] = [
  {
    id: 'joinTerms1',
    title: termsData.joinTerms1.title,
    content: termsData.joinTerms1.contents,
    is_required: true,
    is_visible: true,
    type: TermsType.SIGN_UP,
  },
  {
    id: 'joinTerms2',
    title: termsData.joinTerms2.title,
    content: termsData.joinTerms2.contents,
    is_required: true,
    is_visible: true,
    type: TermsType.SIGN_UP,
  },
  {
    id: 'joinTerms3',
    title: termsData.joinTerms3.title,
    content: termsData.joinTerms3.contents,
    is_required: true,
    is_visible: true,
    type: TermsType.SIGN_UP,
  },
  {
    id: 'emailConsent',
    title: 'EMAIL',
    content: '',
    is_required: false,
    is_visible: true,
    type: TermsType.SIGN_UP,
  },
  {
    id: 'smsConsent',
    title: 'SMS',
    content: '',
    is_required: false,
    is_visible: true,
    type: TermsType.SIGN_UP,
  },
]

const REQUIRED_TERMS = JOIN_TERMS.filter((term) => term.is_required)
const OPTIONAL_TERMS = JOIN_TERMS.filter((term) => !term.is_required)

interface Props {
  disabled?: boolean
}

const SignupTerms = ({ disabled }: Props) => {
  const [isOpen, setIsOpen] = useState(true)
  const { register, watch, setValue } = useFormContext<SignupFormData>()

  const joinTerms1 = watch('joinTerms1')
  const joinTerms2 = watch('joinTerms2')
  const joinTerms3 = watch('joinTerms3')
  const emailConsent = watch('emailConsent')
  const smsConsent = watch('smsConsent')
  const allTermsAgreed = watch('allTermsAgreed')

  const { isLargeScreen } = useIsMobile()

  const buttonSize = isLargeScreen ? 'lg' : 'sm'

  const handleAllTermsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    JOIN_TERMS.forEach((term) => {
      setValue(term.id as keyof SignupFormData, checked, {
        shouldValidate: true,
      })
    })
    setValue('allTermsAgreed', checked, { shouldValidate: true })
  }

  useEffect(() => {
    // 모든 약관이 체크되었는지 확인
    const allChecked = JOIN_TERMS.every((term) => {
      return watch(term.id as keyof SignupFormData)
    })

    if (allTermsAgreed !== allChecked) {
      setValue('allTermsAgreed', allChecked, { shouldValidate: false })
    }
  }, [
    joinTerms1,
    joinTerms2,
    joinTerms3,
    emailConsent,
    smsConsent,
    setValue,
    watch,
    allTermsAgreed,
  ])

  return (
    <div>
      {/* 전체 동의 버튼 */}
      <div className="mt-8 flex items-center">
        <label className="flex w-full items-center">
          <CheckButton
            size={buttonSize}
            {...register('allTermsAgreed')}
            isChecked={allTermsAgreed}
            onChange={handleAllTermsChange}
            disabled={disabled}
          />
          <span
            className="text-text-normal btn1 ml-2 flex w-full cursor-pointer items-center"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            툭스캔 약관 전체 동의
            <Icon
              id="arrow"
              className={clsx(
                'text-text-alternative ml-auto transition-transform',
                isOpen ? 'rotate-180' : 'rotate-0',
                isLargeScreen ? 'h-6 w-6' : 'h-4 w-4'
              )}
            />
          </span>
        </label>
      </div>

      {isOpen && (
        <>
          {/* 구분선 */}
          <div className="bg-black-100 mt-2 h-[1px] w-full" />
          <div className="mt-2 flex flex-col gap-2">
            {REQUIRED_TERMS.map((term) => (
              <ConsentItem
                key={term.id}
                term={term}
                isChecked={!!watch(term.id as keyof SignupFormData)}
                {...register(term.id as keyof SignupFormData)}
                disabled={disabled}
              />
            ))}
          </div>
          <div className="mt-1 px-6">
            <div className="flex items-center gap-x-4">
              {OPTIONAL_TERMS.map((term) => (
                <div key={term.id} className="flex items-center gap-x-2">
                  <div className="size-[16px] lg:size-[24px]">
                    <CheckButton
                      size={buttonSize}
                      isChecked={!!watch(term.id as keyof SignupFormData)}
                      {...register(term.id as keyof SignupFormData)}
                      disabled={disabled}
                    />
                  </div>
                  <span className="text-text-alternative caption1">
                    {term.title}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-text-alternative caption1 mt-1">
              툭스캔의 이벤트를 가장 빠르게 받아볼 수 있어요!
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default SignupTerms
