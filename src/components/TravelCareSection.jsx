import React from "react";
import travelImg from "../assets/jewelleryCareAssets/TravelCareSectionImage.png"
import decoration from "../assets/headUnderline.png";

const tips = [
  "Use a small jewellery pouch or box.",
  "Keep each piece in separate pockets.",
  "Wrap delicate items in soft cloth.",
  "Close all hooks before packing.",
  "Avoid keeping jewellery in loose handbags.",
  "Carry valuable pieces in hand luggage.",
  "Don’t pack jewellery with heavy items.",
  "Check pieces after reaching your destination.",
];

const TravelCareSection = () => {
  return (
    <section className=" py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col items-center mb-4">
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-800">
                    Do's / Don'ts
                  </h2>
                  <img src={decoration} alt="underline" className="w-24 md:w-32 mt-1" />
                </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row gap-8 items-stretch">
          
          {/* LEFT - Text Box */}
          <div className="md:w-1/2 bg-[#efe7e7] p-6 md:p-10 rounded-lg flex">
            <ul className="space-y-5 w-full">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-gray-700 mt-1 text-sm">❝❞</span>
                  <p className="text-gray-700 font-serif text-sm md:text-base leading-relaxed">
                    {tip}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT - Image (MATCH HEIGHT) */}
          <div className="md:w-1/2 flex">
            <img
              src={travelImg}
              alt="Travel Care Jewellery"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default TravelCareSection;