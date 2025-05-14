import ky from 'ky'

export interface KakaoKeywordResponse {
  documents: {
    place_name: string
    address_name: string
    road_address_name?: string
    x: string
    y: string
  }[]
}

export interface KakaoAddressResponse {
  documents: {
    address_name: string
    road_address?: {
      address_name: string
      region_1depth_name: string
      region_2depth_name: string
      region_3depth_name: string
      region_4depth_name?: string
      zone_no: string
    }
    address?: {
      address_name: string
      region_1depth_name: string
      region_2depth_name: string
      region_3depth_name: string
      region_4depth_name?: string
      zone_no: string
    }
    x: string
    y: string
  }[]
}

export interface KakaoAddressDoc {
  address_name: string
  region_1depth_name: string
  region_2depth_name: string
  region_3depth_name: string
  region_4depth_name?: string
  zone_code: string
  longitude: number
  latitude: number
}

interface KakaoAddressApiResponse {
  documents: Array<{
    address_name: string
    road_address?: {
      address_name: string
      region_1depth_name: string
      region_2depth_name: string
      region_3depth_name: string
      region_4depth_name?: string
      zone_no: string
    }
    address?: {
      address_name: string
      region_1depth_name: string
      region_2depth_name: string
      region_3depth_name: string
      region_4depth_name?: string
      zone_no: string
    }
    x: string
    y: string
  }>
}

// export async function searchAddress(
//   keyword: string,
//   lat: number,
//   lng: number,
//   page: string | number = 1,
//   size: string | number = 10
// ) {
//   if (!keyword) return { keywordResults: [], addressResults: [] }

//   try {
//     const validPage = Number(page) > 0 ? Number(page) : 1
//     const validSize = Number(size) > 0 ? Number(size) : 10

//     const keywordResponse = await ky
//       .get('https://dapi.kakao.com/v2/local/search/keyword.json', {
//         headers: {
//           Authorization: `KakaoAK ${process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY}`,
//         },
//         searchParams: {
//           query: keyword,
//           x: lng.toString(),
//           y: lat.toString(),
//           page: validPage.toString(),
//           size: validSize.toString(),
//         },
//       })
//       .json<KakaoKeywordResponse>()

//     if (keywordResponse.documents && keywordResponse.documents.length > 0) {
//       return { keywordResults: keywordResponse.documents, addressResults: [] }
//     }

//     const addressResponse = await ky
//       .get('https://dapi.kakao.com/v2/local/search/address.json', {
//         headers: {
//           Authorization: `KakaoAK ${process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY}`,
//         },
//         searchParams: { query: keyword },
//       })
//       .json<KakaoAddressResponse>()

//     if (addressResponse.documents && addressResponse.documents.length > 0) {
//       return {
//         keywordResults: [],
//         addressResults: addressResponse.documents.map((doc) => ({
//           address_name: doc.address_name,
//           region_1depth_name:
//             doc.road_address?.region_1depth_name ||
//             doc.address?.region_1depth_name ||
//             '',
//           region_2depth_name:
//             doc.road_address?.region_2depth_name ||
//             doc.address?.region_2depth_name ||
//             '',
//           region_3depth_name:
//             doc.road_address?.region_3depth_name ||
//             doc.address?.region_3depth_name ||
//             '',
//           region_4depth_name:
//             doc.road_address?.region_4depth_name ||
//             doc.address?.region_4depth_name ||
//             '',
//           zone_code: doc.road_address?.zone_no || doc.address?.zone_no || '',
//           longitude: parseFloat(doc.x),
//           latitude: parseFloat(doc.y),
//         })),
//       }
//     }

//     return { keywordResults: [], addressResults: [] }
//   } catch (error) {
//     console.error('Kakao API 요청 실패:', error)
//     return { keywordResults: [], addressResults: [] }
//   }
// }

export async function fetchKakaoAddress(
  query: string
): Promise<KakaoAddressDoc | null> {
  if (!query) return null
  try {
    const res = await ky
      .get('https://dapi.kakao.com/v2/local/search/address.json', {
        headers: {
          Authorization: `KakaoAK ${process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY}`,
        },
        searchParams: { query },
      })
      .json<KakaoAddressApiResponse>()

    const doc = res.documents?.[0]
    if (!doc) return null

    // road_address가 있으면 road_address 기준, 없으면 address 기준
    const base = doc.road_address || doc.address
    return {
      address_name: doc.address_name,
      region_1depth_name: base?.region_1depth_name || '',
      region_2depth_name: base?.region_2depth_name || '',
      region_3depth_name: base?.region_3depth_name || '',
      region_4depth_name: base?.region_4depth_name || '',
      zone_code: base?.zone_no || '',
      longitude: parseFloat(doc.x),
      latitude: parseFloat(doc.y),
    }
  } catch (e) {
    console.error('카카오 주소 API 실패', e)
    return null
  }
}
