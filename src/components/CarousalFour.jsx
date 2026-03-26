import React from "react";
import carousalFourBg from "../assets/carousalFourBg.png";
// import carousalFourEarrings from "../assets/carousalFourEarrings.png"

const CarousalFour = () => {
  return (
    <div className="flex flex-col items-center mt-16 h-auto lg:mb-56">
      <img className="relative" src={carousalFourBg} alt="CarousalFourBg" />
      <div className="relative -mt-28 ml-48 lg:-mt-100 lg:ml-150 lg:w-130 flex flex-col items-center lg:p-5 gap-2 lg:gap-5">
        {/* <img src={carousalFourEarrings} alt="CarousalFour earrings images" /> */}
        <h2 className="text-sm lg:text-4xl">Premium Jewelry Collection</h2>
        <ul className="hidden md:flex flex-row lg:gap-7 text-xs lg:text-xl list-disc">
          <li>Elegant</li>
          <li>Luxurious</li>
          <li>Polished</li>
        </ul>
        <button className="w-18 h-8 lg:w-36 lg:h-14 bg-(--buttons) text-white text-sm md:text-2xl rounded-md flex items-center justify-center p-2">
          Explore
        </button>
      </div>
    </div>
  );
};

export default CarousalFour;
