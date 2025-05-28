import { Icon } from '@tookscan/components'

export const AuthHeader = () => {
  return (
    <div className="btn1 mb-8 w-full space-y-2.5 px-6 pb-4 pt-8">
      <button className="text-blue-primary btn2 flex items-center gap-1">
        <Icon id="arrow" width={14} height={14} className="rotate-90" />
        이전
      </button>
      <h1 className="title2">
        툭스캔과 함께
        <br />
        편리한 생활을 시작해요
      </h1>
    </div>
  )
}
