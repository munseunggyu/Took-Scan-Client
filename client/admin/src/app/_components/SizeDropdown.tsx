import DropDown from '@/components/DropDownOld'
import { Icon } from '@tookscan/components'

interface Props {
  size: number
  onChangSize: (value: number) => void
}

const SizeDropdown = ({ size, onChangSize }: Props) => {
  const sizeOptions = [
    {
      label: '10개씩 보기',
      value: 10,
    },
    {
      label: '20개씩 보기',
      value: 20,
    },
    {
      label: '30개씩 보기',
      value: 30,
    },
  ]
  return (
    <div className="relative">
      <DropDown
        options={sizeOptions}
        onChange={(value) => {
          onChangSize(value as number)
        }}
      >
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-sm font-semibold">{size}개씩 보기</span>
          <Icon
            id="control"
            className="text-text-assistive relative bottom-[2px] rotate-180"
            width={16}
            height={16}
          />
        </div>
      </DropDown>
    </div>
  )
}

export default SizeDropdown
