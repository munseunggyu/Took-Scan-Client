'use client'

import { additionalTerm, termsData } from '@/components'
import { useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { ConsentItem } from '.'
import type { SignupFormData } from '../JoinForm'

interface Props {
  disabled?: boolean
}

const SignupTerms = ({ disabled }: Props) => {
  const [isOpen, setIsOpen] = useState(true)
  const { control, watch, setValue } = useFormContext<SignupFormData>()

  const joinTerms1 = watch('joinTerms1')
  const joinTerms2 = watch('joinTerms2')
  const joinTerms3 = watch('joinTerms3')
  const marketingAll = watch('marketingAll')
  const emailConsent = watch('emailConsent')
  const smsConsent = watch('smsConsent')
  const allTermsAgreed = watch('allTermsAgreed')

  const handleAllTermsChange = (checked: boolean) => {
    setIsOpen((prev) => !prev)

    setValue('allTermsAgreed', checked)
    setValue('joinTerms1', checked)
    setValue('joinTerms2', checked)
    setValue('joinTerms3', checked)
    setValue('marketingAll', checked)
    setValue('emailConsent', checked)
    setValue('smsConsent', checked)
  }

  const handleMarketingAll = (checked: boolean) => {
    setValue('marketingAll', checked)
    setValue('emailConsent', checked)
    setValue('smsConsent', checked)
  }

  const updateAgreeAll = () => {
    setTimeout(() => {
      const allChecked = joinTerms1 && joinTerms2 && emailConsent && smsConsent
      setValue('allTermsAgreed', allChecked)
    }, 0)
  }

  useEffect(() => {
    const shouldMarketingAllBeChecked = emailConsent && smsConsent
    if (marketingAll !== shouldMarketingAllBeChecked) {
      setValue('marketingAll', shouldMarketingAllBeChecked)
    }
  }, [emailConsent, smsConsent, marketingAll, setValue])

  // 전체 동의 상태 자동 업데이트
  useEffect(() => {
    const shouldAgreeAllBeChecked =
      joinTerms1 && joinTerms2 && joinTerms3 && emailConsent && smsConsent
    if (allTermsAgreed !== shouldAgreeAllBeChecked) {
      setValue('allTermsAgreed', shouldAgreeAllBeChecked)
    }
  }, [
    joinTerms1,
    joinTerms2,
    joinTerms3,
    emailConsent,
    smsConsent,
    allTermsAgreed,
    setValue,
  ])

  return (
    <div className="my-4">
      {/* 전체 동의 버튼 */}
      <div className="border-b border-gray-200 pb-4">
        <Controller
          name="allTermsAgreed"
          control={control}
          render={({ field }) => (
            <label className="flex cursor-pointer items-center space-x-3">
              <input
                type="checkbox"
                checked={field.value}
                onChange={(e) => {
                  field.onChange(e.target.checked)
                  handleAllTermsChange(e.target.checked)
                }}
                disabled={disabled}
                className="h-5 w-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-lg font-semibold text-gray-900">
                전체 동의
              </span>
            </label>
          )}
        />
      </div>

      {isOpen && (
        <>
          <div className="mt-2 flex flex-col gap-2">
            <ConsentItem
              name="joinTerms1"
              title={termsData.joinTerms1.title}
              content={termsData.joinTerms1.contents}
              required
              onChange={updateAgreeAll}
              disabled={disabled}
            />
            <ConsentItem
              name="joinTerms2"
              title={termsData.joinTerms2.title}
              content={termsData.joinTerms2.contents}
              required
              onChange={updateAgreeAll}
              disabled={disabled}
            />
            <ConsentItem
              name="joinTerms3"
              title={termsData.joinTerms3.title}
              content={termsData.joinTerms3.contents}
              required
              onChange={updateAgreeAll}
              disabled={disabled}
            />
            <ConsentItem
              name="marketingAll"
              title={additionalTerm.title}
              content={additionalTerm.content}
              onChange={handleMarketingAll}
              disabled={disabled}
            />
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                {/* 개별 마케팅 선택 */}
                <div className="ml-7 mt-2 space-y-2">
                  <Controller
                    name="emailConsent"
                    control={control}
                    render={({ field }) => (
                      <label className="flex cursor-pointer items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => {
                            field.onChange(e.target.checked)
                          }}
                          disabled={disabled}
                          className="h-3.5 w-3.5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">
                          이메일 수신 동의
                        </span>
                      </label>
                    )}
                  />

                  <Controller
                    name="smsConsent"
                    control={control}
                    render={({ field }) => (
                      <label className="flex cursor-pointer items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => {
                            field.onChange(e.target.checked)
                          }}
                          disabled={disabled}
                          className="h-3.5 w-3.5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">
                          SMS 수신 동의
                        </span>
                      </label>
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default SignupTerms
