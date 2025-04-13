'use client'

import { useDate } from '@/app/(afterLogin)/_hooks'
import {
  Button,
  Confirm,
  Icon,
  InputField,
  Tag,
  TitleLabel,
} from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useRef } from 'react'

export const DatePicker = () => {
  const { sDate, eDate, setSDate, setEDate } = useDate()

  const currentSDateRef = useRef<HTMLInputElement>(null)
  const currentEDateRef = useRef<HTMLInputElement>(null)

  const { openModal, closeModal } = useModal()

  const openDateModal = () => {
    openModal(
      <Confirm title="날짜 지정하기">
        <div className="flex w-full flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <TitleLabel title="시작일" />
              <InputField
                inputRef={currentSDateRef}
                placeholder={sDate}
                defaultValue={sDate}
              />
            </div>
            <div className="flex flex-col gap-1">
              <TitleLabel title="종료일" />
              <InputField
                inputRef={currentEDateRef}
                placeholder={eDate}
                defaultValue={eDate}
              />
            </div>
          </div>
          <div className="flex flex-row gap-3">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={() => {
                closeModal()
              }}
            >
              닫기
            </Button>
            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={() => {
                const sVal = currentSDateRef.current?.value || sDate
                const eVal = currentEDateRef.current?.value || eDate

                const regex = /^\d{4}\-(0[1-9]|1[0-2])$/
                if (!regex.test(sVal) || !regex.test(eVal)) {
                  alert('날짜 형식이 올바르지 않습니다. 형식: yyyy-mm')
                  return
                }
                const sDateObj = new Date(sVal + '-01')
                const eDateObj = new Date(eVal + '-01')
                if (sDateObj > eDateObj) {
                  alert('시작일은 종료일보다 클 수 없습니다.')
                  return
                }
                setSDate(sVal)
                setEDate(eVal)
                closeModal()
              }}
            >
              저장
            </Button>
          </div>
        </div>
      </Confirm>,
    )
  }

  return (
    <Tag className="bg-blue-secondary font-semibold">
      <span className="text-blue-light">{sDate}</span>{' '}
      <span className="text-blue-dark">~</span>{' '}
      <span className="text-blue-light">{eDate}</span>{' '}
      <button onClick={openDateModal}>
        <Icon
          id="calendar"
          className="text-blue-primary duration-200 hover:scale-110 hover:text-blue-dark"
          width={16}
          height={16}
        />
      </button>
    </Tag>
  )
}
