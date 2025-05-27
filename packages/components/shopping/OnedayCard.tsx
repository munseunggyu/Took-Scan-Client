'use client'
import clsx from 'clsx'
import { ToggleButton } from '..'
import { useToast } from '../../hooks/useToast'

interface Props {
  onedayScan: boolean
  setOnedayScan: (value: boolean) => void
}

export const OnedayCard = ({ onedayScan, setOnedayScan }: Props) => {
  const { showToast } = useToast()

  return (
    <div
      className={clsx(
        'space-y-[10px] rounded-[10px] border bg-white p-4',
        onedayScan ? 'border-blue-primary' : 'border-text-disable'
      )}
    >
      <div>
        <strong className="text-blue-primary btn1">하루 더 빠르게!</strong>
        <p className="h2 flex items-center gap-0.5">
          <span className="relative top-[0.5px]">원데이 스캔 신청하기</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="14"
            viewBox="0 0 12 14"
            fill="none"
          >
            <path
              d="M0.853552 7.14645L7.63518 0.364821C8.00003 -2.71201e-05 8.6113 0.359707 8.46947 0.855807L7.18111 5.36257C7.08979 5.68199 7.32963 6 7.66185 6H11.1058C11.575 6 11.7858 6.58787 11.4236 6.88604L3.30373 13.5699C2.88752 13.9125 2.2985 13.4447 2.53803 12.9617L4.64072 8.72216C4.80555 8.38981 4.56377 8 4.19278 8H1.20711C0.761654 8 0.53857 7.46143 0.853552 7.14645Z"
              fill="#E4D100"
            />
          </svg>
        </p>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-text-alternative caption1">
          페이지당 5원 추가 시 <br />
          PDF를 하루 일찍 받아볼 수 있어요.
        </p>
        <ToggleButton
          isChecked={onedayScan}
          onChange={() => {
            setOnedayScan(!onedayScan)
            if (!onedayScan) {
              showToast('원데이 스캔 신청 완료', 'default', undefined, 'mobile')
            }
          }}
        />
      </div>
    </div>
  )
}
