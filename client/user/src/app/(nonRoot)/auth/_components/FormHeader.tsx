export const FormHeader = ({ title }: { title: string }) => {
  return (
    <div className="w-full max-w-[25rem] flex-row items-center border-b-2 border-blue-primary py-4 text-center text-lg font-semibold text-blue-primary">
      {title}
    </div>
  )
}
