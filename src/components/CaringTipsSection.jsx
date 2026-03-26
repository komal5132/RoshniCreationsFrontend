import React from "react";
import img1 from "../assets/jewelleryCareAssets/CaringTipsImage1.png";
import img2 from "../assets/jewelleryCareAssets/CaringTipsImage2.png";
import img3 from "../assets/jewelleryCareAssets/CaringTipsImage3.png";
import img4 from "../assets/jewelleryCareAssets/CaringTipsImage4.png";
import img5 from "../assets/jewelleryCareAssets/CaringTipsImage5.png";

const tips = [
  {
    img: img1,
    title: "Store Separately",
    desc: "Keep each jewellery piece in a soft pouch or box to prevent scratches, tangling, and unwanted friction damage.",
  },
  {
    img: img2,
    title: "Avoid Moisture",
    desc: "Remove jewellery before bathing or swimming, as water and humidity can cause tarnishing, weakening, and dullness over time.",
  },
  {
    img: img3,
    title: "Keep Away From Chemicals",
    desc: "Perfumes, hairsprays, and lotions contain chemicals that can fade shine and damage delicate handcrafted detailing.",
  },
  {
    img: img4,
    title: "Clean Gently",
    desc: "Use a soft dry cloth to wipe your jewellery after wearing to remove sweat, dust, and surface oils.",
  },
  {
    img: img5,
    title: "Handle With Care",
    desc: "Avoid pulling or dropping your jewellery, as delicate beads and stones may loosen or break easily.",
  },
];

const CaringTipsSection = () => {
  return (
    <section className="py-8 md:py-10 lg:py-1.5 px-4 sm:px-8 lg:px-20">
      <div className="flex flex-col justify-center items-center">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-800 mb-12">
          Caring Tips
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-y-6 gap-x-4">
          {tips.map((tip, index) => {
            // Center last item on desktop
            const isLast = index === tips.length - 1;

            return (
              <div
                key={index}
                className={`flex flex-col items-start ${
                  isLast ? "md:col-span-2 md:flex md:items-center" : ""
                }`}
              >
                {/* Image */}
                <img
                  src={tip.img}
                  alt={tip.title}
                  className="w-full max-w-[140px] sm:max-w-[180px] md:max-w-[300px] lg:max-w-[420px] object-covermx-auto "
                />

                {/* Content */}
                <div
                  className={`mt-4 text-center md:text-center w-full max-w-[140px] sm:max-w-[180px] md:max-w-[300px] lg:max-w-[420px] `}
                >
                  <h4 className="text-sm sm:text-base md:text-lg font-serif text-gray-800">
                    {index + 1}. {tip.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                    {tip.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaringTipsSection;
