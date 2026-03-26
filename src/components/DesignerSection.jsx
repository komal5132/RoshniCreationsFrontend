import React, { useState } from "react";
import aboutDesignerImage from "../assets/aboutPageAssets/aboutDesignerImage.png";
import DesignerImage from "../assets/aboutPageAssets/DesignerImage.png";

const DesignerSection = () => {
  const [showMore, setShowMore] = useState(false);
  const text = `Poonam Panchal is the founder, lead designer, and manufacturer
            behind Roshni Creations. With a deep understanding of craftsmanship
            and an eye for detail, she personally designs and produces every
            jewellery piece in-house. Her work reflects precision, creativity,
            and a strong commitment to quality. Driven by a genuine passion for
            handcrafted jewellery, Poonam blends traditional techniques with
            contemporary design sensibilities. Each creation is thoughtfully
            made, carrying her dedication, integrity, and artistic vision from
            concept to completion.`;
  return (
    <section className="w-full py-6 md:py-12 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Image */}
        <div className="w-full lg:w-[260px] flex justify-center">
          <img
            src={DesignerImage}
            alt="Designer"
            className="rounded-md object-cover w-[120px] md:w-[260px] lg:w-full"
          />
        </div>

        {/* Center Content */}
        <div className="flex-1 text-center lg:text-left max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-800 mb-2">
            About Designer
          </h2>

          <h3 className="text-xl sm:text-2xl font-medium text-gray-700 mb-4">
            Poonam Panchal
          </h3>

          {/* Text */}
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            <span className="block sm:hidden">
              {showMore ? text : text.slice(0, 180) + "..."}
            </span>

            <span className="hidden sm:block">{text}</span>
          </p>

          {/* Button only for mobile */}
          <div className="sm:hidden mt-3">
            <button
              onClick={() => setShowMore(!showMore)}
              className="text-sm font-medium text-gray-800 underline underline-offset-4 hover:text-black transition"
            >
              {showMore ? "Show Less" : "Read More"}
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full hidden lg:w-[260px] lg:flex justify-center">
          <img
            src={aboutDesignerImage}
            alt="Jewellery Model"
            className="rounded-md object-cover w-[120px] md:w-[260px] lg:w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default DesignerSection;
