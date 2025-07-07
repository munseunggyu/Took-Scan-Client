import { AdminButton, Icon } from '@tookscan/components'
import clsx from 'clsx'

interface Props {
  isFilterOpen: boolean
  onClick: () => void
}

export const FilterButton = ({ isFilterOpen, onClick }: Props) => {
  return (
    <AdminButton
      className={clsx(
        'body2 hover:text-text-normal',
        isFilterOpen
          ? 'text-text-normal bg-blue-primary/10'
          : 'text-text-alternative border-black-200'
      )}
      icon={
        <Icon
          id="filter"
          width={20}
          height={20}
          className="text-text-alternative"
        />
      }
      onClick={onClick}
      iconPosition="right"
      size="md"
      variant="secondary"
    >
      필터
    </AdminButton>
  )
}
