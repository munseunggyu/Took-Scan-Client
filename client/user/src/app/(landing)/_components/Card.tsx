import Image from 'next/image'

interface CardProps {
  title: string
  description: string
  imgSrc: string
  alt: string
  mobileImgSrc?: string
  imgWidth?: number
  imgHeight?: number
  containerClassName?: string
  imageWrapperClassName?: string
}

export const Card = ({
  title,
  description,
  imgSrc,
  mobileImgSrc,
  alt,
  imgWidth = 100,
  imgHeight = 100,
  containerClassName = '',
  imageWrapperClassName = '',
}: CardProps) => {
  return (
    <div
      className={`flex max-h-[25rem] min-h-[25rem] w-full max-w-[18rem] flex-col overflow-hidden rounded-xl bg-[#F2F7FF] shadow-sm sm:max-w-[21rem] lg:max-w-[23rem] ${containerClassName} [@media(max-width:639px)]:max-h-[15rem] [@media(max-width:639px)]:min-h-[12rem] [@media(max-width:639px)]:flex-row [@media(max-width:639px)]:items-center [@media(max-width:639px)]:justify-between`}
    >
      <div className="p-6">
        <h3 className="btn1 mb-2">{title}</h3>
        <p className="body2 mb-4 text-gray-700">{description}</p>
      </div>
      <div
        className={`relative flex h-40 items-end justify-center sm:h-40 ${imageWrapperClassName} [@media(max-width:639px)]:mt-0 [@media(max-width:639px)]:h-auto [@media(max-width:639px)]:w-auto [@media(max-width:639px)]:items-center [@media(max-width:639px)]:justify-center [@media(max-width:639px)]:pr-4`}
      >
        {mobileImgSrc ? (
          <>
            <div className="block sm:hidden">
              <Image src={mobileImgSrc} alt={alt} width={150} height={180} />
            </div>
            <div className="hidden sm:block">
              <Image
                src={imgSrc}
                alt={alt}
                width={imgWidth}
                height={imgHeight}
              />
            </div>
          </>
        ) : (
          <Image src={imgSrc} alt={alt} width={imgWidth} height={imgHeight} />
        )}
      </div>
    </div>
  )
}
