'use client'
import { getUserDetail } from '@/api/user'
import GoogleCircle from '@/assets/images/login/GoogleCircle.svg'
import KakaoCircle from '@/assets/images/login/KakaoCircle.svg'
import NaverCircle from '@/assets/images/login/NaverCircle.svg'
import StepSection from '@/components/SetpSection'
import { useQuery } from '@tanstack/react-query'
import { CheckButton, Icon } from '@tookscan/components'
import { ToggleButton } from '@tookscan/components/ui/ToggleButton'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const handlePrevPage = () => {}

function getNowString() {
  const now = new Date()
  return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 ${now.getHours()}시`
}

const infoBoxClass = 'body2 flex items-center gap-2 rounded-lg p-3 bg-black-50'
const infoLabelClass = 'text-text-alternative'
const infoValueClass = 'body2 text-text-normal'
const infoBoxGrayClass = 'body2 space-y-2 rounded-lg p-3 bg-gray-50'

const providerInfo: Record<string, { icon: React.ReactNode; label: string }> = {
  DEFAULT: { icon: null, label: '앱로그인' },
  KAKAO: {
    icon: (
      <Image
        src={KakaoCircle}
        alt="카카오 로그인"
        width={440}
        height={48}
        className="w-full"
      />
    ),
    label: '카카오톡으로 로그인했어요',
  },
  GOOGLE: {
    icon: (
      <Image
        src={GoogleCircle}
        alt="구글 로그인"
        width={440}
        height={48}
        className="w-full"
      />
    ),
    label: '구글로 로그인했어요',
  },
  NAVER: {
    icon: (
      <Image
        src={NaverCircle}
        alt="네이버 로그인"
        width={440}
        height={48}
        className="w-full"
      />
    ),
    label: '네이버로 로그인했어요',
  },
}

function InfoRow({
  icon,
  label,
  value,
  valueClass = infoValueClass,
  iconClass = '',
}: {
  icon: string
  label: string
  value: React.ReactNode
  valueClass?: string
  iconClass?: string
}) {
  return (
    <div className={infoBoxClass}>
      <Icon id={icon} width={16} height={17} className={iconClass} />
      <span className={infoLabelClass}>{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  )
}

function AddressAndRequestBox({
  addressLines,
  request,
}: {
  addressLines: string[]
  request: string
}) {
  return (
    <div className={infoBoxGrayClass}>
      <div className="flex items-start gap-2">
        <Icon id="book" width={16} height={17} />
        <span className={infoLabelClass}>책 받을 주소</span>
        <div className={infoValueClass}>
          {addressLines.map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Icon id="message" width={16} height={17} />
        <span className={infoLabelClass}>배송요청사항</span>
        <span className={infoValueClass}>{request}</span>
      </div>
    </div>
  )
}

const UserPage = () => {
  const [emailConsent, setEmailConsent] = useState(false)
  const [smsConsent, setSmsConsent] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const router = useRouter()

  const { data: userDetail } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  const stepData = {
    step1: {
      title: '내 정보',
      description: `${userDetail?.name ?? ''} 님 개인정보를 관리할 수 있어요.`,
    },
  }

  useEffect(() => {
    if (userDetail) {
      setEmailConsent(userDetail.is_receive_email)
      setSmsConsent(userDetail.is_receive_sms)
    }
  }, [userDetail])

  const address = userDetail?.address
  const addressLines = address
    ? [
        address.zone_code, // 1줄: 우편번호
        address.address_name, // 2줄: 도로명
        address.address_detail, // 3줄: 상세주소
      ]
    : []

  const eventOn = emailConsent || smsConsent

  const handleToggle = () => {
    const now = getNowString()
    if (eventOn) {
      setEmailConsent(false)
      setSmsConsent(false)
      showToast(`${now}\n툭스캔의 문자/이메일 알림에 거부했어요.`)
    } else {
      setEmailConsent(true)
      setSmsConsent(true)
      showToast(`${now}\n툭스캔의 문자/이메일 알림에 동의했어요.`)
    }
  }

  // 이메일 체크
  const handleEmailCheck = () => {
    const now = getNowString()
    setEmailConsent((prev) => {
      showToast(
        `${now}\n툭스캔의 문자 알림에 ${!prev ? '동의했어요.' : '거부했어요.'}`
      )
      return !prev
    })
  }

  // SMS 체크
  const handleSmsCheck = () => {
    const now = getNowString()
    setSmsConsent((prev) => {
      showToast(
        `${now}\n툭스캔의 이메일 알림에 ${!prev ? '동의했어요.' : '거부했어요.'}`
      )
      return !prev
    })
  }

  function showToast(message: string) {
    setToastMessage(message)
    setToastOpen(true)
    setTimeout(() => setToastOpen(false), 2000) // 2초(2000ms) 동안 표시
  }

  const provider = userDetail?.provider ?? 'DEFAULT'
  const accountEmail = userDetail?.email ?? ''

  return (
    <div>
      <div className="flex w-full flex-col gap-8 bg-white px-6 py-8">
        <StepSection stepData={stepData} handlePrevPage={handlePrevPage} />
        {/* 계정 정보 */}
        <div>
          <div className="mb-4 flex items-center">
            <span className="h3">계정 정보</span>
            <button
              onClick={() => router.push('/profile/user/edit/account')}
              className="flex"
            >
              <Icon id="modify" width={15} height={15} />
            </button>
          </div>
          {provider === 'DEFAULT' ? (
            <div className="space-y-2">
              <div className="bg-black-50 flex flex-row gap-2 rounded-lg p-3">
                <span className="text-text-alternative body2 mb-1">아이디</span>
                <span className="body2 text-text-normal">
                  {userDetail?.serial_id}
                </span>
              </div>
              <div className="bg-black-50 flex flex-row gap-2 rounded-lg p-3">
                <span className="text-text-alternative body2 mb-1">
                  비밀번호
                </span>
                <span className="body2 text-text-normal select-none tracking-widest">
                  ●●●●●●●●
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-blue-secondary body2 flex items-center gap-2 rounded-lg p-3">
              {providerInfo[provider].icon}
              <span className="text-text-alternative">
                {providerInfo[provider].label}
              </span>
              <span className="body2 text-text-normal ml-auto">
                {accountEmail}
              </span>
            </div>
          )}
        </div>

        {/* 기본 정보 */}
        <div>
          <div className="mb-4 flex items-center">
            <span className="h3">기본 정보</span>
            <button
              onClick={() => router.push('/profile/user/edit/info')}
              className="flex"
            >
              <Icon id="modify" width={15} height={15} />
            </button>
          </div>
          <div className="space-y-2">
            <InfoRow
              icon="call"
              label="휴대폰 번호"
              value={userDetail?.phone_number}
            />
            <InfoRow
              icon="email"
              label="이메일 주소"
              value={
                userDetail?.email ? (
                  userDetail.email
                ) : (
                  <span className="text-[#F25C5C]">
                    PDF를 받을 주소를 등록해주세요.
                  </span>
                )
              }
            />
            <AddressAndRequestBox
              addressLines={addressLines}
              request="경비실에 맡겨주세요."
            />
          </div>
        </div>
      </div>

      {/* 이벤트 소식 */}
      <div className="rounded-xl bg-blue-50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="h3 leading-tight">
            툭스캔 이벤트 소식
            <br />
            남들보다 더 빠르게 받기
          </span>
          <ToggleButton isChecked={eventOn} onChange={handleToggle} />
        </div>
        <div className="rounded bg-white p-4">
          <div className="text-text-normal body2 mb-2 flex flex-row items-center gap-2">
            [선택] 광고 및 이벤트 목적의 개인정보 수집 및 이용 동의
            <button className="flex">
              <Icon id="vector" width={7} height={14} />
            </button>
          </div>
          <div className="flex gap-4 p-2">
            <label className="flex items-center gap-1">
              <CheckButton
                size="sm"
                isChecked={emailConsent}
                onClick={handleEmailCheck}
              />
              <span className="caption1 text-text-alternative">E-Mail</span>
            </label>
            <label className="flex items-center gap-1">
              <CheckButton
                size="sm"
                isChecked={smsConsent}
                onClick={handleSmsCheck}
              />
              <span className="caption1 text-text-alternative">SMS</span>
            </label>
          </div>
        </div>
      </div>

      {toastOpen && (
        <div
          className="body2 fixed bottom-20 left-1/2 z-[9999] flex w-fit -translate-x-1/2 items-center justify-center rounded-3xl bg-black/60 px-8 py-2 text-white"
          style={{
            textAlign: 'center',
            whiteSpace: 'pre',
          }}
        >
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default UserPage
