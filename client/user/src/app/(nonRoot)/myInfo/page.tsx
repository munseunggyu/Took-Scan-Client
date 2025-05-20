'use client'
import StepSection from '@/components/SetpSection'

import { CheckButton, Icon } from '@tookscan/components'
import { useState } from 'react'

const ToggleSwitch = ({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: () => void
}) => (
  <button
    type="button"
    className={`flex h-6 w-12 items-center rounded-full px-1 transition-colors duration-200 ${checked ? 'bg-blue-500' : 'bg-gray-300'}`}
    onClick={onChange}
    aria-pressed={checked}
  >
    <span className={`mr-1 text-xs text-white ${checked ? '' : 'opacity-0'}`}>
      ON
    </span>
    <span
      className={`h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-6' : ''}`}
    ></span>
  </button>
)
const stepData = {
  step1: {
    title: '내 정보',
    description: '김스캔님 개인정보를 관리할 수 있어요.',
  },
}

const handlePrevPage = () => {}

const MyInfoPage = () => {
  const [eventOn, setEventOn] = useState(true)
  const [emailConsent, setEmailConsent] = useState(true)
  const [smsConsent, setSmsConsent] = useState(true)

  return (
    <div>
      <div className="flex w-full flex-col gap-8 bg-white px-6 py-8">
        <StepSection stepData={stepData} handlePrevPage={handlePrevPage} />
        {/* 계정 정보 */}
        <div>
          <div className="mb-2 flex items-center">
            <span className="font-bold">계정 정보</span>
            <button onClick={() => {}} className="flex">
              <Icon
                id="modify"
                width={15}
                height={15}
                className="text-gray-500"
              />
            </button>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-400">
            <span>앱로그인</span>
            <span>가변공간</span>
          </div>
        </div>

        {/* 기본 정보 */}
        <div>
          <div className="mb-2 flex items-center">
            <span className="font-bold">기본 정보</span>
            <button onClick={() => {}} className="flex">
              <Icon
                id="modify"
                width={15}
                height={15}
                className="text-gray-500"
              />
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center rounded-lg bg-gray-50 px-3 py-2 text-sm">
              <Icon id="call" width={16} height={17} />
              <span className="text-gray-500">휴대폰 번호</span>
              <span className="ml-auto font-medium text-black">
                010-1234-5678
              </span>
            </div>
            <div className="flex items-center rounded-lg bg-gray-50 px-3 py-2 text-sm">
              <Icon id="email" width={16} height={17} />
              <span className="text-gray-500">이메일 주소</span>
              <span className="ml-auto font-medium text-black">
                tookscan@gmail.com
              </span>
            </div>
            <div className="flex items-start rounded-lg bg-gray-50 px-3 py-2 text-sm">
              <Icon id="book" width={16} height={17} />
              <div>
                <span className="text-gray-500">책 받을 주소</span>
                <div className="ml-0.5 mt-1 font-medium text-black">
                  (22747)
                  <br />
                  인천시 서구 청라한울로96
                  <br />
                  321동 101호
                </div>
              </div>
            </div>
            <div className="flex items-center rounded-lg bg-gray-50 px-3 py-2 text-sm">
              <Icon id="message" width={16} height={17} />
              <span className="text-gray-500">배송요청사항</span>
              <span className="ml-auto font-medium text-black">
                경비실에 맡겨주세요.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 이벤트 소식 */}
      <div className="rounded-xl bg-blue-50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-bold leading-tight">
            툭스캔 이벤트 소식
            <br />
            남들보다 더 빠르게 받기
          </span>
          <ToggleSwitch
            checked={eventOn}
            onChange={() => setEventOn((v) => !v)}
          />
        </div>
        <div className="rounded bg-white p-3">
          <div className="mb-2 text-xs text-gray-500">
            [선택] 광고 및 이벤트 목적의 개인정보 수집 및 이용 동의
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-1">
              <CheckButton
                size="sm"
                isChecked={emailConsent}
                onClick={() => setEmailConsent((v) => !v)}
              />
              <span>E-Mail</span>
            </label>
            <label className="flex items-center gap-1">
              <CheckButton
                size="sm"
                isChecked={smsConsent}
                onClick={() => setSmsConsent((v) => !v)}
              />
              <span>SMS</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyInfoPage
