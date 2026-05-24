import { FaCoffee } from "react-icons/fa";

export default function Footer() {
  const footerLinks = [
    { id: 1, text: "الخصوصية", url: "#" },
    { id: 2, text: "الشروط والأحكام", url: "#" },
    { id: 3, text: "التوظيف", url: "#" },
  ];

  return (
    <footer className="w-full bg-[#3D2B1F] text-[#FDFBF7]">
      <div className="container mx-auto px-4 py-12 md:py-16" dir="rtl">
        
        <div className="border-t border-[#FDFBF71A] pt-8 md:pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex flex-row items-center gap-3">
              <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
                خطوة جمل
              </h2>
              <FaCoffee className="text-[#B38B67] text-2xl md:text-3xl" />
            </div>

            <p className="text-[#FDFBF766] text-[14px] md:text-[15px] text-center md:text-right font-light">
              جميع الحقوق محفوظة لشركة خطوة جمل © ٢٠٢٦
            </p>
          </div>


          <ul className="flex flex-row flex-wrap justify-center items-center gap-6 md:gap-10">
            {footerLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  className="text-[#FDFBF799] text-[15px] md:text-[16px] font-medium transition-colors duration-200 hover:text-[#B38B67] active:text-[#B38B67]"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
