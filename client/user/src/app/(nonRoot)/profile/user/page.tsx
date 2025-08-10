'use client'
import { authKeys, updateUserDetail } from '@/api/auth'
import { getUserDetail } from '@/api/user'
import GoogleCircle from '@/assets/images/login/GoogleCircle.svg'
import KakaoCircle from '@/assets/images/login/KakaoCircle.svg'
import NaverCircle from '@/assets/images/login/NaverCircle.svg'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Checkbox, Icon } from '@tookscan/components'
import { ToggleButton } from '@tookscan/components/ui/ToggleButton'
import { useModal } from '@tookscan/hooks'
import { useToast } from '@tookscan/hooks'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { additionalTerm } from '@/components/Terms'

const getNowString = () => {
  const now = new Date()
  return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 ${now.getHours()}시`
}

const infoBoxClass = 'body2 flex items-center gap-2 rounded-lg p-3 bg-black-50'
const infoLabelClass = 'text-text-alternative'
const infoValueClass = 'body2 text-text-normal'

const providerInfo: Record<
  string,
  { icon: React.ReactNode; label: string; content: string }
> = {
  KAKAO: {
    icon: (
      <Image
        src={KakaoCircle}
        alt="카카오 로그인"
        className="h-[1rem] w-[1rem]"
      />
    ),
    label: '카카오톡',
    content: '카카오톡으로 로그인했어요',
  },
  GOOGLE: {
    icon: (
      <Image
        src={GoogleCircle}
        alt="구글 로그인"
        className="h-[1rem] w-[1rem]"
      />
    ),
    label: '구글',
    content: '구글로 로그인했어요',
  },
  NAVER: {
    icon: (
      <Image
        src={NaverCircle}
        alt="네이버 로그인"
        className="h-[1rem] w-[1rem]"
      />
    ),
    label: '네이버',
    content: '네이버로 로그인했어요',
  },
}

function InfoRow({
  label,
  value,
  valueClass = infoValueClass,
}: {
  label: string
  value: React.ReactNode
  valueClass?: string
}) {
  return (
    <div className={infoBoxClass}>
      <span className={infoLabelClass}>{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  )
}

const UserPage = () => {
  const [emailConsent, setEmailConsent] = useState(false)
  const [smsConsent, setSmsConsent] = useState(false)
  const router = useRouter()
  const { showToast } = useToast()
  const queryClient = useQueryClient()
  const { openModal, closeModal, setFullScreen } = useModal()

  const { data: userDetail } = useQuery({
    queryKey: ['userDetail'],
    queryFn: async () => {
      const data = await getUserDetail()

      return data
    },
  })

  const updateConsentMutation = useMutation({
    mutationFn: async ({ email, sms }: { email: boolean; sms: boolean }) => {
      if (!userDetail) throw new Error('userDetail 없음')
      // userDetail에서 필요한 값만 추출 (null/undefined 방지)
      const requestBody = {
        phone_number: userDetail.phone_number,
        email: userDetail.email,
        address: userDetail.address,
        delivery_request: userDetail.delivery_request,
        is_receive_email: email,
        is_receive_sms: sms,
        gender: userDetail.gender,
        birth: userDetail.birth,
      }

      const res = await updateUserDetail(requestBody)

      return res
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [authKeys.detail()] })
    },
    onError: () => {
      showToast('수신동의 설정에 실패했습니다.')
    },
  })

  useEffect(() => {
    if (userDetail) {
      // 서버에서 받은 값으로 설정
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
      ].filter(Boolean)
    : []

  const isAddressEmpty = addressLines.length === 0

  const eventOn = emailConsent || smsConsent

  const handleToggle = async () => {
    const now = getNowString()
    const newEmailConsent = !eventOn
    const newSmsConsent = !eventOn

    // Optimistic update
    setEmailConsent(newEmailConsent)
    setSmsConsent(newSmsConsent)

    try {
      await updateConsentMutation.mutateAsync({
        email: newEmailConsent,
        sms: newSmsConsent,
      })

      if (eventOn) {
        showToast(`${now} \n 툭스캔의 문자/이메일 알림에 거부했어요.`)
      } else {
        showToast(`${now} \n 툭스캔의 문자/이메일 알림에 동의했어요.`)
      }
    } catch (error) {
      // 실패 시 롤백
      setEmailConsent(eventOn)
      setSmsConsent(eventOn)
    }
  }

  const handleEmailCheck = async () => {
    const now = getNowString()
    const next = !emailConsent

    setEmailConsent(next)

    try {
      await updateConsentMutation.mutateAsync({
        email: next,
        sms: smsConsent,
      })
      showToast(
        `${now}\n툭스캔의 이메일 알림에 ${next ? '동의했어요.' : '거부했어요.'}`
      )
    } catch (error) {
      setEmailConsent(!next)
    }
  }

  const handleSmsCheck = async () => {
    const now = getNowString()
    const next = !smsConsent

    setSmsConsent(next)

    try {
      await updateConsentMutation.mutateAsync({
        email: emailConsent,
        sms: next,
      })
      showToast(
        `${now}\n툭스캔의 문자 알림에 ${next ? '동의했어요.' : '거부했어요.'}`
      )
    } catch (error) {
      setSmsConsent(!next)
    }
  }

  const provider = userDetail?.provider ?? 'DEFAULT'

  const openAdditionalTermModal = () => {
    setFullScreen(true)
    openModal(
      <div role="dialog" aria-labelledby="modal-title" className="z-[100001]">
        <h3 id="modal-title" className="h3 flex items-center px-5 py-4">
          <span className="relative top-[1.5px] truncate">약관 상세</span>
          <button
            type="button"
            className="ml-auto"
            onClick={() => {
              closeModal()
              setFullScreen(false)
            }}
          >
            <Icon
              id="close"
              className="text-text-normal"
              width={20}
              height={20}
            />
          </button>
        </h3>

        <div className="my-8 flex h-[calc(100vh-118px)] flex-col gap-4 overflow-y-scroll px-4 text-[#504D4D]">
          <div className="flex flex-col gap-2">
            <span className="btn1">{additionalTerm.title}</span>
          </div>
          <div className="body2 flex h-full flex-col gap-4">
            {additionalTerm.content}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex w-full flex-col gap-8 bg-white px-6 py-8">
        <div className="flex flex-col gap-1">
          <h1 className="title1">내 정보</h1>
          <p className="body1 text-text-alternative">
            {userDetail?.name ?? ''}님 개인정보를 관리할 수 있어요.
          </p>
        </div>
        {/* 계정 정보 */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="h3">계정 정보</span>
            {provider === 'DEFAULT' && (
              <button
                type="button"
                onClick={() => router.push('/profile/user/edit/account')}
                className="flex"
              >
                <span className="btn1 text-text-alternative underline">
                  수정
                </span>
              </button>
            )}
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
            <div className="body2 flex items-center gap-2 rounded-lg bg-white p-3 shadow-[0px_0px_4px_0px_rgba(38,61,139,0.20)]">
              {providerInfo[provider].icon}
              <span className="text-text-alternative">
                {providerInfo[provider].label}
              </span>
              <span className="body2 text-text-normal ml-auto">
                {providerInfo[provider].content}
              </span>
            </div>
          )}
        </div>

        {/* 기본 정보 */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="h3">기본 정보</span>
            <button
              type="button"
              onClick={() => router.push('/profile/user/edit/info')}
              className="flex"
            >
              <span className="btn1 text-text-alternative underline">수정</span>
            </button>
          </div>
          <div className="space-y-2">
            <InfoRow label="휴대폰 번호" value={userDetail?.phone_number} />
            <InfoRow
              label="이메일 주소"
              value={
                userDetail?.email ? (
                  userDetail.email
                ) : (
                  <span className="text-error">
                    PDF를 받을 주소를 등록해주세요.
                  </span>
                )
              }
            />
            <div className="body2 bg-black-50 flex items-start gap-2 rounded-lg p-3">
              <span className={infoLabelClass}>책 받을 주소</span>
              <div className={infoValueClass}>
                {isAddressEmpty ? (
                  <span className="text-error">
                    스캔한 책을 돌려받을 주소를 등록해주세요.
                  </span>
                ) : (
                  addressLines.map(
                    (line, idx) => line && <div key={idx}>{line}</div>
                  )
                )}
              </div>
            </div>
            {userDetail?.delivery_request && (
              <InfoRow
                label="배송요청사항"
                value={userDetail.delivery_request}
              />
            )}
          </div>
        </div>
      </div>

      {/* 이벤트 소식 */}
      <div className="bg-blue-50 px-6 pb-12 pt-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="h3 leading-tight">
            툭스캔 이벤트 소식
            <br />
            남들보다 더 빠르게 받기
          </span>
          <ToggleButton checked={eventOn} onChange={handleToggle} />
        </div>
        <div className="rounded bg-white p-4">
          <div className="text-text-normal body2 mb-2 flex flex-row items-center gap-2">
            [선택] 광고 및 이벤트 목적의 개인정보 수집 및 이용 동의
            <button
              className="flex"
              type="button"
              onClick={openAdditionalTermModal}
            >
              <Icon id="vector" width={7} height={14} />
            </button>
          </div>
          <div className="flex gap-4 p-2">
            <label className="flex items-center gap-1">
              <Checkbox checked={emailConsent} onChange={handleEmailCheck} />
              <span className="caption1 text-text-alternative">E-Mail</span>
            </label>
            <label className="flex items-center gap-1">
              <Checkbox checked={smsConsent} onChange={handleSmsCheck} />
              <span className="caption1 text-text-alternative">SMS</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserPage
