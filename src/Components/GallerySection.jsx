import { FaArrowLeft } from "react-icons/fa";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";

export default function GallerySection() {
  return (
    <div>
      <div className="w-full bg-[#3D2B1F]">
        <div className="container py-24 mx-auto px-4" dir="rtl">
          <div className="flex flex-row justify-between pb-12 items-end">
            {/* Right Side (Text) */}
            <div className="flex flex-col gap-4 max-w-xl">
              <h2 className="text-[#FDFBF7] text-4xl font-bold">
                تجربة المكان
              </h2>
              <p className="text-[#FDFBF799] text-[16px]">
                تصميم يدمج بين الحداثة وروح الصحراء السعودية، ليخلق جواً من
                الراحة والهدوء.
              </p>
            </div>

            {/* Left Side  */}
            <div className="text-[#B38B67] font-bold flex flex-row gap-2 items-center whitespace-nowrap cursor-pointer hover:underline">
              <p>رؤية المزيد من الصور</p>
              <FaArrowLeft />
            </div>
          </div>

          <div
            className=" flex flex-col-reverse md:grid md:grid-cols-2 gap-6 mt-8"
            dir="ltr"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-video md:aspect-square">
                <img
                  src={img3}
                  className="w-full h-full object-cover rounded-2xl"
                  alt="Gallery 3"
                />
              </div>

              <div className=" aspect-video md:aspect-square">
                <img
                  src={img2}
                  className="w-full h-full object-cover rounded-2xl"
                  alt="Gallery 2"
                />
              </div>

              <div className=" col-span-1 md:col-span-2 h-50 md:h-auto aspect-video md:aspect-auto">
                <img
                  src={img4}
                  className="w-full h-full object-cover rounded-2xl"
                  alt="Gallery 4"
                />
              </div>
            </div>

            <div className="w-full min-h-62.5 md:min-h-100 aspect-video md:aspect-auto md:h-full ">
              <img
                src={img1}
                className="w-full h-full object-cover rounded-2xl"
                alt="Gallery 1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
