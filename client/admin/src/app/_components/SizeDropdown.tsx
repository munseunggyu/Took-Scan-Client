import { Dropdown } from '@/components'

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
      <Dropdown
        options={sizeOptions}
        onChange={(value) => {
          onChangSize(value as number)
        }}
        value={size}
      />
    </div>
  )
}

export default SizeDropdown
