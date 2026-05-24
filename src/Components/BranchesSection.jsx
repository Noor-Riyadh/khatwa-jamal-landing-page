import img from "../assets/maps.png";
import BranchesCard from "./BranchesCard";
import { FaInstagram } from "react-icons/fa";
import icon from "../assets/X.svg";
import icon1 from "../assets/Group.svg";

export default function BranchesSection() {
  const branchesData = [
    {
      id: 1,
      name: "فرع الملقا - الرياض",
      location: "طريق أنس بن مالك، حي الملقا",
      hours: "مفتوح ٢٤ ساعة",
    },
    {
      id: 2,
      name: "فرع السليمانية - الرياض",
      location: "شارع الضباب، حي السليمانية",
      hours: "من ٦ صباحاً - ٢ فجراً",
    },
    {
      id: 3,
      name: "فرع الدرعية - جاكس",
      location: "حي جاكس، الدرعية التاريخية",
      hours: "من ٤ مساءً - ١٢ منتصف الليل",
    },
  ];

  return (
    <div className="w-full bg-[#FDFBF7] py-24">
      <div
        className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        dir="rtl"
      >
        {/* Right Side  */}
        <div>
          <div className="flex flex-col gap-6 w-full">
            <h2 className="text-[#3D2B1F] text-4xl font-bold mb-4">
              تفضل بزيارتنا
            </h2>
            <p className="text-[#3D2B1F99] text-[16px] mb-4">
              نحن متواجدون في أهم مناطق الرياض لخدمتكم يومياً.
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full">
            {branchesData.map((el) => {
              return (
                <BranchesCard
                  key={el.id}
                  name={el.name}
                  location={el.location}
                  hours={el.hours}
                />
              );
            })}
          </div>

          <div className="flex flex-row gap-4 mt-4 justify-start">
            <button className="w-10 h-10 rounded-full border border-[#3D2B1F20] flex justify-center items-center text-[#3D2B1F99] hover:bg-white transition-all font-bold">
              <FaInstagram />
            </button>
            <button className="w-10 h-10 rounded-full border border-[#3D2B1F20] flex justify-center items-center text-[#3D2B1F99] hover:bg-white transition-all">
              <img src={icon} alt="X logo" className="w-5 h-3" />
            </button>
            <button className="w-10 h-10 rounded-full border border-[#3D2B1F20] flex justify-center items-center text-[#3D2B1F99] hover:bg-white transition-all">
              <img src={icon1} alt="Hand Logo" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Left Side  */}
        <div className="w-full aspect-square max-w-125 mx-auto lg:mx-0">
          <img
            src={img}
            className="w-full h-full object-cover rounded-2xl shadow-md"
            alt="Gallery 1"
          />
        </div>
        
      </div>
    </div>
  );
}
