export const isPromotion = () => {
  return process.env.NEXT_PUBLIC_TUK_PROMOTION === 'true'
}

export const isPromotionDeploy = () => {
  return process.env.NEXT_PUBLIC_TUK_PROMOTION_DEPLOY === 'true'
}
