import { CiLocationOn } from "react-icons/ci";
export default function BranchesCard({ name, location, hours }) {
  return (
    <div
      className="bg-[#FFFFFF01] flex flex-row gap-4 border border-[#3D2B1F0D] shadow-sm rounded-2xl p-5 w-full transition-all hover:shadow-md "
      dir="rtl"
    >
      <div className="bg-[#B38B671A] h-12 w-12 rounded-xl flex justify-center items-center font-bold text-xl shrink-0 text-[#B38B67] ">
        <CiLocationOn className="stroke-[0.5] font-bold" />
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-[#3D2B1F] text-[16px] font-bold">{name}</h2>
        <p className="text-[#3D2B1F99] text-[12px] font-normal">{location}</p>
        <p className="text-[#B38B67] text-[12px] font-normal mt-1">{hours}</p>
      </div>
    </div>
  );
}

