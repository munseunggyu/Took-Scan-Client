export const topHeightSize = 'lg:h-[90px] h-[4rem]'
export const IS_PROD = process.env.NEXT_PUBLIC_APP_ENV === 'production'

export const ACCESS_TOKEN_NAME = IS_PROD ? 'prod_access_token' : 'access_token'
export const REFRESH_TOKEN_NAME = IS_PROD
  ? 'prod_refresh_token'
  : 'refresh_token'
