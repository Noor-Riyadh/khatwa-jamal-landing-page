import Logo from "../assets/Background.svg";

export default function MainHeader() {
  return (
    <div className="w-full py-4.5 flex justify-center bg-[#FDFBF7]">
      <div className="container flex justify-between items-center px-6 cursor-pointer">
        <button className="bg-brown py-4 px-2.5 rounded-3xl text-[#FDFBF7] text-lg font-bold whitespace-nowrap cursor-pointer">
          اطلب الآن
        </button>
        <nav className="hidden md:flex gap-8 text-brown font-bold cursor-pointer">
          <a>فروعنا</a>
          <a>المعرض</a>
          <a>القائمة</a>
          <a>الرئيسية</a>
        </nav>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-bold">جمل خطوه</p>
          <img src={Logo} alt="" />
        </div>
      </div>
    </div>
  );
}
