'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { debounce } from 'lodash'
import { useEffect, useRef, useState } from 'react'
import { searchAddress } from '../../../api'
import type { KakaoAddressDoc } from '../../../api/kakao'

interface SearchAddressProps {
  onSelect: (doc: KakaoAddressDoc) => void
  onClose: () => void
}

export function SearchAddress({ onSelect, onClose }: SearchAddressProps) {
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

  const uniqueResults =
    data?.pages?.flatMap((page) => page.addressResults || []) || []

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
        () => {
          // 위치 정보 접근이 거부되면 서울 좌표 사용
          setCenter({
            lat: 37.5665,
            lng: 126.978,
          })
        }
      )
    } else {
      // Geolocation을 지원하지 않는 경우 서울 좌표 사용
      setCenter({
        lat: 37.5665,
        lng: 126.978,
      })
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
    setKeyword(value)
  }, 500)

  return (
    <div className="h-full w-full">
      <header className="flex h-12 items-center border-b px-4">
        <button onClick={onClose}>X</button>
        <h1 className="flex-1 text-center">주소 검색</h1>
      </header>
      <input
        autoFocus
        className="w-full p-3"
        placeholder="도로명, 지번, 건물명 검색"
        value={keyword}
        onChange={(e) => {
          debouncedSetKeyword(e.target.value)
        }}
      />
      <div className="px-4 py-2 text-xs text-gray-500">
        이렇게 검색해보세요.
        <br />• 도로명 + 건물번호{' '}
        <span className="text-blue-500">예) 청학로29번길</span>
        <br />• 동/읍/리/리 + 번지{' '}
        <span className="text-blue-500">예) 청학동 149-2</span>
        <br />• 건물명, 아파트명{' '}
        <span className="text-blue-500">예) 반포 자이, 분당 주공 1차</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {uniqueResults.length ? (
          uniqueResults.map((doc) => (
            <button
              key={doc.address_name + doc.zone_code}
              className="block w-full border-b px-4 py-3 text-left"
              onClick={() => onSelect(doc)}
            >
              <div className="font-semibold">{doc.address_name}</div>
              <div className="text-xs text-blue-500">{doc.zone_code}</div>
            </button>
          ))
        ) : keyword ? (
          <div className="py-8 text-center text-gray-400">
            검색 결과가 없어요 😢
            <br />
            검색하신 주소가 맞는지 다시 확인해주세요.
          </div>
        ) : null}
      </div>
    </div>
  )
}
