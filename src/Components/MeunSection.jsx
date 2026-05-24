import { useState } from "react";
import ProductCard from "./ProductCard";

export default function MeunSection() {
  const [products] = useState([
    {
      name: "كولد برو",
      price: "٢٢ ر.س",
      description: "منقوعة لمدة ١٨ ساعة لاستخراج أعمق النكهات ببرودة منعشة.",
    },
    {
      name: "فلات وايت",
      price: "١٨ ر.س",
      description: "توازن مثالي بين الإسبريسو والحليب المبخر بقوام حريري.",
    },
    {
      name: "V60 كولومبي",
      price: "٢٤ ر.س",
      description: "إيحاءات الشوكولاتة، الكراميل، وحمضية لطيفة.",
    },
    {
      name: "كورتادو",
      price: "١٦ ر.س",
      description: "كمية متساوية من الإسبريسو والحليب لقوة تركيز ونكهة غنية.",
    },
    {
      name: "قهوة سعودية (بريميوم)",
      price: "١٥ ر.س",
      description: 'خلطة "خطوة جمل" الخاصة مع الهيل والزعفران الفاخر.',
    },
    {
      name: "سبانش لاتيه",
      price: "٢٠ ر.س",
      description:
        "مزيج الإسبريسو مع الحليب المكثف والمحلى بالمحلى بطريقتنا الخاصة.",
      most: true,
    },
  ]);
  return (
    <div className="flex justify-center">
      <div className="container flex flex-col items-center gap-10 py-24">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-[#3D2B1F] text-4xl font-bold">
            قائمة القهوة المختصة
          </h1>
          <p className="w-20 h-1 bg-[#B38B67] rounded-full"></p>
          <p className="text-[#3D2B1F99] text-[16px]">
            محاصيلنا مختارة بعناية ومحمصة محلياً لنقدم لك كوباً لا يُنسى.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((el, index) => {
            return (
              <ProductCard
                key={index}
                ProductName={el.name}
                Price={el.price}
                description={el.description}
                most={el.most}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
