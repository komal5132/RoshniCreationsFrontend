import React, { useState } from "react";
import decoration from "../assets/headUnderline.png";

const OurStorySection = () => {
  const [showFull, setShowFull] = useState(false);

  const text = `Roshni Creations was born from a simple belief that beauty lies in
  details and handmade creations carry a soul of their own. It began
  with a passion for designing jewellery that is elegant, meaningful,
  and comfortable for everyday life. Every piece is thoughtfully
  designed with care, creativity, and respect for handcrafted work,
  and is made in small batches to ensure quality, finish, and
  uniqueness.`;

  const shortText = text.substring(0, 160) + "...";

  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-16 flex justify-center">
      
      {/* Container */}
      <div className="w-full max-w-5xl bg-[#FCF2F2] rounded-md px-6 py-8 md:px-12 md:py-10 text-center">

        {/* Heading */}
        <div className="flex flex-col items-center mb-4">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-800">
            Our Story
          </h2>
          <img
            src={decoration}
            alt="underline"
            className="w-24 md:w-32 mt-1"
          />
        </div>

        {/* Text */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
          
          {/* Mobile */}
          <span className="block md:hidden">
            {showFull ? text : shortText}
          </span>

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

export default OurStorySection;