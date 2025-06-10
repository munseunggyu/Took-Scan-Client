import { Icon } from '@tookscan/components'

const MaxBookNotice = () => {
  return (
    <div className="bg-blue-pressed mt-8 w-full space-y-[2px] rounded-[10px] p-4">
      <p className="text-text-normal h3">
        한 주문에 주문할 수 있는 책은{' '}
        <span className="text-blue-primary">최대 20권까지</span>에요
      </p>
      <a
        href="https://forms.gle/GEiBe19MkrWEXy8r5"
        className="text-text-alternative caption1 flex items-center py-0.5"
        target="_blank"
      >
        대량 주문을 하실 경우{' '}
        <span className="text-text-normal flex items-center gap-1 underline">
          &nbsp;여기
        </span>
        로 연락주세요 <Icon id="chevron-right" width={16} height={16} />
      </a>
    </div>
  )
}

export default MaxBookNotice
