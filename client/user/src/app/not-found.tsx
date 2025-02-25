'use client'
import { Error } from '@/components'

const NotFoundPage = () => {
  return (
    <Error
      title="찾으시는 페이지가 없어요 🫥"
      description=<>
        방금까지 여기 있었는데... 혹시 시간 여행 중이신가요? <br />
        주소가 잘못되었거나, 페이지가 삭제된 것 같아요
      </>
    />
  )
}

export default NotFoundPage
