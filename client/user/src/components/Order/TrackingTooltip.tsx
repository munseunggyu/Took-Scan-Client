import { Divider, Icon, Tooltip } from '@tookscan/components'

interface Props {
  tooltip: boolean
  setTooltip: (tooltip: boolean) => void
}
export const TrackingTooltip = ({ tooltip, setTooltip }: Props) => {
  return (
    <Tooltip
      isVisible={tooltip}
      setIsVisible={setTooltip}
      isClickable
      tooltipBtn={
        <span className="flex items-center gap-0.5">
          <span className="text-text-alternative body2 relative cursor-pointer">
            배송비
          </span>{' '}
          <Icon
            className="text-text-alternative opacity-[0.5]"
            id="infoCircle"
            width={16}
            height={16}
          />
        </span>
      }
    >
      <div className="text-text-alternative mb-4 px-4 pt-2">
        <div className="flex items-center gap-1 py-2.5">
          <Icon id="infoCircle" width={16} height={16} className="relative" />
          <span className="btn1">배송비 안내</span>
          <button className="ml-auto" onClick={() => setTooltip(false)}>
            <Icon id="close" width={16} height={16} />
          </button>
        </div>
        <Divider />
        <div className="body2 mt-1">
          <span>낱장 또는 스프링 제본 복원은 배송비가 발생해요.</span>
          <ul>
            <li>0~5kg : 3,000원</li>
            <li>5~10kg : 4,000원</li>
            <li>10~15kg : 5,000원</li>
          </ul>
          <p className="mt-4">
            ※제주도/도서산간 지역은 추가 운임비가 책정돼요.
          </p>
        </div>
      </div>
    </Tooltip>
  )
}
