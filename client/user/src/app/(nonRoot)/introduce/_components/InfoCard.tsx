import Image, { type StaticImageData } from 'next/image'

interface InfoCardProps {
  step: number
  title: string
  imageUrl: string | StaticImageData
  imageAlt: string
  listItems: string[]
}

export const InfoCard = ({
  step,
  title,
  imageUrl,
  imageAlt,
  listItems,
}: InfoCardProps) => {
  return (
    <div className="bg-whiteshadow-lg w-full overflow-hidden rounded-xl">
      <div className="bg-blue-primary flex items-center gap-3 px-4 py-3 text-white">
        <span className="text-blue-primary h3 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-white">
          {step}
        </span>
        <h3 className="h3">{title}</h3>
      </div>

      <div>
        <div className="relative">
          <Image
            src={imageUrl}
            alt={imageAlt}
            className="h-auto w-full"
            priority
          />
        </div>
        <div className="border-blue-primary-20% border-[1px] px-4 py-6">
          <ul className="space-y-3">
            {listItems.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" />
                <span className="text-normal body2">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
