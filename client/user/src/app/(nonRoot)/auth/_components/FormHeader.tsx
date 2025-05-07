export const FormHeader = ({ title }: { title: string }) => {
  return (
    <div className="border-blue-primary text-blue-primary w-full max-w-[25rem] flex-row items-center border-b-2 py-4 text-center text-lg font-semibold">
      {title}
    </div>
  )
}
