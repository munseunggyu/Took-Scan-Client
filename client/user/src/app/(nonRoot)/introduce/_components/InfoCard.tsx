import Image, { type StaticImageData } from 'next/image'
import React from 'react'

interface InfoCardProps {
  step?: number
  title: React.ReactNode
  imageUrl?: string | StaticImageData
  imageAlt?: string
  imageHeight?: string
  listItems?: string[]
  children?: React.ReactNode
}

export const InfoCard = ({
  step,
  title,
  imageUrl,
  imageAlt,
  imageHeight,
  listItems,
  children,
}: InfoCardProps) => {
  return (
    <div className="w-full rounded-xl">
      <div className="bg-blue-primary flex items-center gap-3 rounded-t-xl px-4 py-3 text-white">
        {step && (
          <span className="text-blue-primary h3 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-white">
            {step}
          </span>
        )}
        <h3 className="h3">{title}</h3>
      </div>

      <div>
        <div className="relative">
          {imageUrl && imageAlt && (
            <Image
              src={imageUrl}
              alt={imageAlt}
              className={`w-full bg-[#DBE9FF] ${imageHeight || 'h-auto lg:max-h-[18.875rem] lg:object-contain'}`}
              priority
            />
          )}
        </div>
        <div className="border-blue-primary-20% rounded-b-xl border-[1px] bg-white px-4 py-6">
          {listItems ? (
            <ul className="body2 space-y-1.5">
              {listItems.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 rounded-full" />
                  <span
                    className="text-normal body2"
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                </li>
              ))}
            </ul>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  )
}
