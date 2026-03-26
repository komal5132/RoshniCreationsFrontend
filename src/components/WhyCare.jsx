import React, { useState } from "react";
import decoration from "../assets/headUnderline.png";

const WhyCare = () => {
  const [showFull, setShowFull] = useState(false);

  const text = `Every piece of jewellery carries a story — a gift, a celebration, a quiet everyday moment. Caring for it means preserving those memories, protecting its sparkle, and honoring the emotions woven into every handcrafted detail.`;

  const shortText = text.substring(0, 160) + "...";

  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-16 flex justify-center">
      {/* Container */}
      <div className="w-full max-w-5xl bg-[#FCF2F2] rounded-md px-6 py-8 md:px-12 md:py-10 text-center">
        {/* Heading */}
        <div className="flex flex-col items-center mb-4">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-800">
            Why Care
          </h2>
          <img src={decoration} alt="underline" className="w-24 md:w-32 mt-1" />
        </div>

        {/* Text */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
          {/* Mobile */}
          <span className="block md:hidden">{showFull ? text : shortText}</span>

          {/* Desktop */}
          <span className="hidden md:block">{text}</span>
        </p>

        {/* Show More / Less Button (only mobile) */}
        <div className="mt-3 md:hidden">
          <button
            onClick={() => setShowFull(!showFull)}
            className="text-pink-500 text-sm font-medium hover:underline transition"
          >
            {showFull ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyCare;
