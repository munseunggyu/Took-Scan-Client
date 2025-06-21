import { IntroduceTabs } from './_components/IntroduceTabs'

export default function IntroduceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex w-full flex-col">
      <div className="flex w-full flex-col items-start px-6 pt-8">
        <p className="title1 text-start">
          쉽고 편리한
          <br />
          툭스캔을 소개해요
        </p>
      </div>
      <IntroduceTabs />
      <main className="flex w-full justify-center">
        <div className="flex w-full flex-col items-center">{children}</div>
      </main>
    </div>
  )
}
