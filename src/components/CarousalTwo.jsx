import React from "react";
import carousalTwoImage from "../assets/carousalTwoImage.png";
import CustomButton from "./CustomButton";

const CarousalTwo = () => {
  return (
    <div>
      <div className="flex flex-col xs:flex-row sm:flex-row items-center justify-center gap-5 mt-16 ">
        <div className="flex flex-col items-center gap-2 md:gap-5 ">
          <h1 className="text-2xl lg:text-7xl text-center">
            Signature Premium <br /> Collection
          </h1>
          <span className="hidden md:flex lg:text-2xl w-70 text-center">
            Our most exclusive designs created for refined, modern jewellery lovers
          </span>
          {/* <button className="lg:w-36 lg:h-14 bg-(--buttons) text-white font-sans text-xl md:text-2xl rounded-md flex items-center justify-center p-2">
            Explore
          </button> */}
          <CustomButton />
        </div>
        <img
          className="w-46 md:w-96 lg:w-145"
          src={carousalTwoImage}
          alt="carousalTwoImage"
        />
      </div>
    </div>
  );
};

export default CarousalTwo;
