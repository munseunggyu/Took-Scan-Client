import { headers } from 'next/headers'

/**
 * User Agent를 기반으로 모바일 디바이스인지 감지합니다.
 * @param userAgent - User Agent 문자열
 * @returns 모바일 디바이스 여부
 */
export function isMobileDevice(userAgent: string): boolean {
  return /Mobi|Android/i.test(userAgent)
}

/**
 * User Agent를 기반으로 태블릿 디바이스인지 감지합니다.
 * @param userAgent - User Agent 문자열
 * @returns 태블릿 디바이스 여부
 */
export function isTabletDevice(userAgent: string): boolean {
  return (
    /iPad|Tablet/i.test(userAgent) ||
    (/Android/i.test(userAgent) && !/Mobi/i.test(userAgent))
  )
}

/**
 * 서버에서 요청 헤더로부터 User Agent를 가져와 디바이스 타입을 감지합니다.
 * @returns 모바일 디바이스 여부
 */
export async function getInitialDeviceType() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent') || ''

  return {
    isMobile: isMobileDevice(userAgent),
    isTablet: isTabletDevice(userAgent),
    userAgent,
  }
}
