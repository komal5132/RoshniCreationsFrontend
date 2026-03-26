import React from "react";
import heroImg from "../assets/RoshniCreations.png";
import CustomButton from "./CustomButton";

const HeroSection = () => {
  return (
    <div className="relative">
      <img className="w-full" src={heroImg} alt="heroImg" />
      {/* <CustomButton className="absolute bottom-96 left-1/3 -translate-x-1/2"/> */}
      <button className="absolute bottom-80 left-1/5 px-8 py-3 text-lg font-medium text-white rounded-2xl bg-gradient-to-r from-rose-400 to-pink-500 shadow-lg shadow-pink-300/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-400/60">
        Explore Creations
      </button>
    </div>
  );
};

export default HeroSection;
