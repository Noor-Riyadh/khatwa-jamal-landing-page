import image1 from "../assets/Vector1.svg";
export default function ProductCard({ ProductName, Price, description, most }) {
  return (
    //
    <div
      className="bg-[#FDFBF7] border border-[#3D2B1F0D] p-8 rounded-3xl flex flex-col gap-4"
      dir="rtl"
    >
      <div className="w-full flex justify-between gap-4">
        <h2 className="text-[#3D2B1F] text-[20px] font-bold">{ProductName}</h2>
        <p className="text-[#B38B67] text-[16px] font-bold">{Price}</p>
      </div>
      <p className="text-[#3D2B1F99] text-[14px]">{description}</p>
      {most && (
        <p className="self-start flex flex-row gap-2 bg-[#B38B671A] px-3 py-4 rounded-full">
          <img src={image1} alt="" />
          <span className="text-[#B38B67] text-[16px]">الأكثر طلباً</span>
        </p>
      )}
    </div>
  );
}
