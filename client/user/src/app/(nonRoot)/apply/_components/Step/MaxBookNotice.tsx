const MaxBookNotice = () => {
  return (
    <div className="bg-blue-pressed mt-8 w-full space-y-[8px] rounded-[10px] p-4">
      <p className="text-text-normal btn1">
        한 주문에 주문할 수 있는 책은
        <br />
        <span className="text-blue-primary">최대 20권</span>까지에요
      </p>
      <a
        href="https://forms.gle/GEiBe19MkrWEXy8r5"
        className="text-text-alternative caption2 mt-2 flex items-center"
        target="_blank"
      >
        대량 주문을 하실 경우 여기로 연락주세요 &gt;
      </a>
    </div>
  )
}

export default MaxBookNotice
