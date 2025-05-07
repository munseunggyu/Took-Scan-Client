interface FeatureBoxProps {
  title: string
  description: string
}

export const FeatureBox = ({ title, description }: FeatureBoxProps) => {
  return (
    <div className="bg-blue-secondary flex w-full max-w-[35rem] items-center justify-between rounded-lg px-4 py-3">
      <div className="h2 font-medium text-gray-600">{title}</div>
      <div className="text-blue-primary h3 font-semibold">{description}</div>
    </div>
  )
}
