'use client'

import { additionalTerm, termsData } from '@/components'
import { Checkbox, Icon } from '@tookscan/components'
import clsx from 'clsx'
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
    const shouldMarketingAllBeChecked = emailConsent || smsConsent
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
      <h2 className="h2 text-text-normal mb-2">약관 동의</h2>
      {/* 전체 동의 버튼 */}
      <div className="border-black-100 border-b pb-2">
        <div className="flex items-center justify-between rounded-lg bg-[#F2F7FF] p-2">
          <Controller
            name="allTermsAgreed"
            control={control}
            render={({ field }) => (
              <label className="flex flex-1 cursor-pointer items-center space-x-2">
                <Checkbox
                  checked={field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked)
                    handleAllTermsChange(e.target.checked)
                  }}
                  disabled={disabled}
                />
                <span className="btn1">전체 동의</span>
              </label>
            )}
          />
          <button type="button" onClick={() => setIsOpen((prev) => !prev)}>
            <Icon
              id="chevron-up"
              className={clsx(
                'text-text-assistive transform transition-transform duration-300 ease-in-out',
                { 'rotate-180': isOpen }
              )}
              width={20}
              height={20}
            />
          </button>
        </div>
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
            <div className="ml-5">
              {/* 개별 마케팅 선택 */}
              <div className="flex flex-1 items-center gap-[10px]">
                <Controller
                  name="emailConsent"
                  control={control}
                  render={({ field }) => (
                    <label className="flex cursor-pointer items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          field.onChange(!field.value)
                        }}
                        disabled={disabled}
                        className="flex h-3 w-3 items-center justify-center transition-colors"
                      >
                        <Icon
                          id="check"
                          className={clsx('transition-colors', {
                            'text-blue-primary': field.value,
                            'text-text-alternative': !field.value,
                          })}
                        />
                      </button>
                      <span
                        className={clsx('caption1', {
                          'text-blue-primary': field.value,
                          'text-text-alternative': !field.value,
                        })}
                      >
                        E-Mail
                      </span>
                    </label>
                  )}
                />

                <Controller
                  name="smsConsent"
                  control={control}
                  render={({ field }) => (
                    <label className="flex cursor-pointer items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          field.onChange(!field.value)
                        }}
                        disabled={disabled}
                        className="flex h-3 w-3 items-center justify-center transition-colors"
                      >
                        <Icon
                          id="check"
                          className={clsx('transition-colors', {
                            'text-blue-primary': field.value,
                            'text-text-alternative': !field.value,
                          })}
                        />
                      </button>
                      <span
                        className={clsx('caption1', {
                          'text-blue-primary': field.value,
                          'text-text-alternative': !field.value,
                        })}
                      >
                        SMS
                      </span>
                    </label>
                  )}
                />
              </div>
              <p className="caption2 text-text-alternative mt-[6px]">
                툭스캔의 이벤트를 가장 빠르게 받아볼 수 있어요!
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default SignupTerms
