import React from "react";
import carousalOneImage from "../assets/carousalOneImage.png";
import CustomButton from "./CustomButton";

const CaraousalOne = () => {
  return (
    <div className="hidden md:flex flex-col justify-center"> 
      <div className="flex flex-col xs:flex-row sm:flex-row items-center justify-center gap-5 mt-16 ">
        <img className="w-46 md:w-96 lg:w-145" src={carousalOneImage} alt="carousalOneImage" />
        <div className="flex flex-col items-center gap-2 md:gap-8 ">
          <h1 className="text-2xl lg:text-8xl ">Designed to Be <br /> Remembered</h1>
          <span className="hidden md:flex lg:text-4xl text-center">Elegance, perfectly paired</span>
          {/* <button className="lg:w-36 lg:h-14 bg-(--buttons) text-white font-sans text-xl md:text-2xl rounded-md flex items-center justify-center p-2">Explore</button> */}
          <CustomButton/>
        </div>
      </div>
    </div>
  );
};

export default CaraousalOne;
