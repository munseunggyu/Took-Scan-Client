import Script from 'next/script'

export const NaverAnalytics = () => {
  const naverAnalyticsId = process.env.NEXT_PUBLIC_NAVER_ANALYTICS_ID

  if (!naverAnalyticsId) {
    return null
  }

  return (
    <>
      <Script
        src="//wcs.naver.net/wcslog.js"
        strategy="beforeInteractive" // 또는 "lazyOnload"
      />
      <Script
        strategy="lazyOnload"
        id="naver-analytics"
        dangerouslySetInnerHTML={{
          __html: `
            if(!wcs_add) var wcs_add = {};
            wcs_add["wa"] = "${naverAnalyticsId}";
            if(window.wcs) {
            wcs_do();
            }
          `,
        }}
      />
    </>
  )
}
