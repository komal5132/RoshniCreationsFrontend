import React, { useState } from "react";
import decoration from "../assets/decorationTwo.png";
import image1 from "../assets/aboutPageAssets/ValuesPhilosophySectionOne.png";
import image2 from "../assets/aboutPageAssets/ValuesPhilosophySectionTwo.png";
import image3 from "../assets/aboutPageAssets/ValuesPhilosophySectionThree.png";
import image4 from "../assets/aboutPageAssets/ValuesPhilosophySectionFour.png";

const ValuesPhilosophySection = () => {
  const [showValues, setShowValues] = useState(false);
  const [showPhilosophy, setShowPhilosophy] = useState(false);

  return (
    <section className=" py-16 lg:py-24 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

        {/* LEFT CARD */}
        <div className="bg-[#FBF1F1] p-6 lg:p-8 rounded-md max-w-xs mx-auto lg:mx-0 lg:flex lg:flex-col items-center">
          <img
            src={image1}
            className=" mb-6 rounded-md mx-auto lg:mx-0"
          />

          <h2 className="text-xl lg:text-2xl">
            Our Values
          </h2>
          <img
            src={decoration}            
          />

          <p className="text-sm text-gray-700 leading-relaxed text-center lg:text-left">
            <span className={`${!showValues ? "line-clamp-5 lg:line-clamp-none" : ""} text-justify`}>
              At Roshni Creations, we value handcrafted work, quality, and uniqueness.
              Our jewellery is not mass-produced and is created with attention to detail
              at every stage. We believe jewellery should feel personal, which is why we
              focus on customisation, lightweight comfort, and subtle festive elegance.
              Honesty, craftsmanship, and love for the art guide our work.
            </span>
          </p>

          <button
            onClick={() => setShowValues(!showValues)}
            className="text-pink-500 text-sm mt-2 lg:hidden"
          >
            {showValues ? "Show Less" : "Show More"}
          </button>
        </div>

        {/* CENTER EDITORIAL IMAGES */}
        <div className="relative flex justify-center items-center h-[520px]">

          {/* TOP IMAGE */}
          <img
            src={image2}
            className="absolute top-0 left-24 -translate-x-[60%] w-56 lg:w-72 rounded-md"
          />

          {/* BOTTOM IMAGE */}
          <img
            src={image3}
            className="absolute bottom-0 left-10 translate-x-[10%] w-64 lg:w-80 rounded-md shadow-xl"
          />
        </div>

        {/* RIGHT CARD */}
        <div className="bg-[#FBF1F1] p-6 lg:p-8 rounded-md max-w-xs mx-auto lg:mx-0 lg:flex lg:flex-col items-center">
          
          <h2 className="text-xl lg:text-2xl font-medium text-center lg:text-left">
            Our Philosophy
          </h2>
          <img
            src={decoration}            
          />

          <p className="text-sm text-gray-700 leading-relaxed text-center lg:text-left">
            <span className={`${!showPhilosophy ? "line-clamp-5 lg:line-clamp-none" : ""} text-justify` }>
              We believe jewellery should balance tradition with simplicity and
              complement the wearer’s personality without feeling heavy or overdone.
              From selecting materials to final finishing, every step reflects our
              belief in creating meaningful, comfortable jewellery. As a small,
              women-led creative brand, we support handmade work and skilled artisans,
              valuing quality over quantity.
            </span>
          </p>

          <button
            onClick={() => setShowPhilosophy(!showPhilosophy)}
            className="text-pink-500 text-sm mt-2 lg:hidden"
          >
            {showPhilosophy ? "Show Less" : "Show More"}
          </button>

          {/* IMAGE BOTTOM RIGHT */}
          <img
            src={image4}
            className=" mt-6 ml-auto rounded-md"
          />
        </div>
      </div>
    </section>
  );
};

export default ValuesPhilosophySection;