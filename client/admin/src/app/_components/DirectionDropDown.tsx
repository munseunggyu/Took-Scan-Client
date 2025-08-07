import type { OrderSearchType } from '@/api/orders'
import DropDown from '@/components/DropDownOld'
import type { Direction } from '@/types'
import { Icon } from '@tookscan/components'

interface Props {
  onChangeSort: (sortType: string, direction: Direction) => void
  title: string
  orderType: string
  searchParams: OrderSearchType
}

const DirectionDropDown = ({
  onChangeSort,
  title,
  orderType,
  searchParams,
}: Props) => {
  const options = [
    {
      label: '오름차순',
      value: 'ASC',
    },
    {
      label: '내림차순',
      value: 'DESC',
    },
  ]
  return (
    <DropDown
      onChange={() => {
        onChangeSort(
          orderType,
          searchParams.direction === 'DESC' ? 'ASC' : 'DESC'
        )
      }}
      options={options}
      className={'top-[35px]'}
    >
      <div className="flex items-center gap-2">
        {title}
        <Icon
          id="sort"
          className="relative bottom-[1px] rotate-180"
          width={16}
          height={16}
        />
      </div>
    </DropDown>
  )
}

export default DirectionDropDown
