import Nawaf from "../assets/nawaf3.png";
export default function HeroSection() {
  return (
    <div className="w-full min-h-dvh bg-[url(/Nawaf_background.png)] bg-center bg-cover flex justify-center">
      <div className="container py-22.5 px-6  flex items-center justify-between gap-8 overflow-hidden">
        {/**/}
        <div className="w-148 h-185 relative hidden lg:flex">
          <img
            src={Nawaf}
            className="w-full h-full rounded-4xl object-cover px-0 py-0"
            alt=" Nawaf is found here "
          />
          <div className="w-60 bg-white rounded-2xl p-6 flex items-center absolute -right-6 -bottom-6 gap-4">
            <div className="flex flex-col" dir="rtl">
              <p className="text-[16px] font-bold text-[#3D2B1F]">
                محاصيل مختصة
              </p>
              <p className="text-[16px] text-[#3D2B1F99]">
                من أفضل مزارع العالم
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#B38B67] flex items-center justify-center">
              <p className="text-white font-bold">١٠+</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6" dir="rtl">
          <p className="text-[#B38B67] text-[16px] font-bold md:items-start">
            خطوةٌ واحدة.. حكايةٌ لا تنتهي
          </p>
          <p className="text-[#3D2B1F] text-4xl md:text-5xl lg:text-7xl font-bold">
            فن القهوة المختصة
            <br />
            <span className="text-[#B38B67] text-4xl md:text-5xl lg:text-7xl font-bold ">
              بلمسة سعودية
            </span>
          </p>
          <p className="text-[#3D2B1FB2] text-lg w-full md:w-lg">
            نؤمن بأن كل حبة بن تحمل قصة، وفي خطوة جمل نأخذك في رحلة تذوق فريدة
            تجمع بين أصالة الجزيرة العربية وأحدث تقنيات التحميص العالمية.
          </p>
          <div className="flex gap-4 flex-col md:flex-row">
            <button className="w-full md:w-auto px-10 h-12 rounded-xl bg-[#3D2B1F] text-[#FDFBF7] text-lg whitespace-nowrap font-bold cursor-pointer">
              اكتشف المنيو
            </button>
            <button className="w-full md:w-auto px-10 h-12 rounded-xl border-2 border-[#3D2B1F] text-[#3D2B1F] text-lg whitespace-nowrap font-bold cursor-pointer">
              فروعنا القريبة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
