'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { debounce } from 'lodash'
import type { ChangeEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '../'
import { searchAddress } from '../../../api'
import { devConsole } from '../../../utils'

interface SearchAddressProps {
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  closeModal: () => void
}

export const SearchAddress = ({ onChange, closeModal }: SearchAddressProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const [keyword, setKeyword] = useState<string>('')
  const [center, setCenter] = useState({ lat: 0, lng: 0 })

  const { data, hasNextPage, fetchNextPage } = useInfiniteQuery({
    queryKey: ['search address', keyword, center.lat, center.lng],
    queryFn: ({ pageParam = 1 }) =>
      searchAddress(keyword, center.lat, center.lng, pageParam, 10),
    enabled: !!keyword,
    getNextPageParam: (lastPage, allPages) => allPages.length + 1,
    initialPageParam: 1,
  })

  const uniqueResults = (() => {
    const allResults =
      data?.pages?.flatMap((page) => [
        ...(page.keywordResults || []),
        ...(page.addressResults || []),
      ]) || []

    const map = new Map<string, (typeof allResults)[0]>()
    allResults.forEach((item) => {
      const key = (
        'road_address_name' in item ? item.road_address_name : item.address_name
      ) as string
      if (key && !map.has(key)) {
        map.set(key, item)
      }
    })
    return Array.from(map.values())
  })()

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus()
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => console.error(`Geolocation Error: ${error.message}`)
      )
    }
  }, [])

  useEffect(() => {
    if (!loadMoreRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage()
        }
      },
      { root: null, rootMargin: '0px', threshold: 0.1 }
    )
    observer.observe(loadMoreRef.current)
    return () => {
      if (loadMoreRef.current) observer.unobserve(loadMoreRef.current)
    }
  }, [fetchNextPage, hasNextPage])

  const debouncedSetKeyword = debounce((value: string) => {
    devConsole.log(`🔍 입력한 검색어: ${value}`)
    setKeyword(value)
  }, 500)

  return (
    <div className="z-50 flex h-96 w-full flex-col">
      <div className="border-blue-secondary flex h-14 w-full flex-row items-center justify-start rounded-lg border-2">
        <Icon
          id="search"
          width={20}
          height={20}
          className="text-blue-primary ml-2"
        />
        <input
          ref={inputRef}
          type="text"
          className="mx-2 h-full w-full focus:outline-none"
          placeholder="주소를 입력하세요"
          onChange={(e) => debouncedSetKeyword(e.target.value)}
        />
      </div>

      <div className="bg-blue-secondary text-blue-primary border-blue-secondary mt-2 flex w-full flex-row items-center justify-start rounded-t-lg border-2 px-4 py-1 font-semibold">
        검색 결과
      </div>

      <div className="hide-scrollbar border-blue-secondary relative flex h-full w-full flex-col overflow-y-scroll rounded-b-lg border-2">
        {uniqueResults.length > 0 ? (
          uniqueResults.map((doc, docIndex) => (
            <button
              key={docIndex}
              className="hover:bg-blue-secondary w-full border-b border-gray-200 p-3 text-left"
              onClick={() => {
                const addressValue =
                  'road_address_name' in doc
                    ? doc.road_address_name
                    : doc.address_name
                onChange({
                  target: { name: 'address', value: addressValue },
                } as ChangeEvent<HTMLInputElement>)
                closeModal()
              }}
            >
              <div className="flex w-full cursor-pointer flex-row items-center justify-start p-1 py-4">
                <Icon
                  id="place"
                  width={24}
                  height={24}
                  className="text-blue-primary mx-2"
                />
                <div className="flex w-full flex-col items-start justify-center">
                  <p className="font-semibold text-black">
                    {'place_name' in doc ? doc.place_name : doc.address_name}
                  </p>
                  <p className="text-sm text-zinc-500">
                    {'road_address_name' in doc
                      ? doc.road_address_name
                      : doc.address_name}
                  </p>
                </div>
              </div>
            </button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-4">
            <p className="text-gray-500">검색 결과가 없습니다.</p>
            {keyword && (
              <button
                onClick={() => {
                  onChange({
                    target: { name: 'address', value: keyword },
                  } as ChangeEvent<HTMLInputElement>)
                  closeModal()
                }}
                className="mt-4 flex items-center gap-2 rounded-md bg-blue-500 px-4 py-2 text-white"
              >
                <Icon id="edit" width={20} height={20} />"{keyword}" 직접
                입력하기
              </button>
            )}
          </div>
        )}
        <div ref={loadMoreRef} className="text-center" />
      </div>
    </div>
  )
}
