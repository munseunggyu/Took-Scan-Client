interface Props {
  title: string
  description?: string
  editable?: boolean
  onEdit?: () => void
}

export const OrderFieldTitle = ({
  title,
  description,
  editable,
  onEdit,
}: Props) => {
  return (
    <div className="flex justify-between">
      <div>
        <h3 className="h3">{title}</h3>
        <p className="caption1 text-text-alternative">{description}</p>
      </div>
      {editable && (
        <button
          className="caption1 text-text-alternative underline"
          type="button"
          onClick={onEdit}
        >
          수정
        </button>
      )}
    </div>
  )
}
