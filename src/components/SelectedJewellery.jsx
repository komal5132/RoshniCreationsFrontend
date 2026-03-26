import React from "react";
import decoration from "../assets/headUnderline.png";
import { selectedJewelleryData } from "../assets/selectedJewelleryData";

const SelectedJewellery = () => {
  return (
    <div className="flex flex-col items-center gap-3 sm:mt-4 lg:mt-16">
      <div className="w-42 lg:w-72 flex flex-col items-center ">
        <h2 className="md:text-xl lg:text-2xl">Selected Jewellery</h2>
        <img src={decoration} alt="Heading Underline decoration" />
      </div>
      <div className="w-full flex flex-wrap justify-center gap-2 lg:gap-28 ">
        {selectedJewelleryData.map((item) => {
          return (
            <div
              key={item.id}
             className="group bg-white flex flex-col items-center gap-1 p-2 rounded-lg shadow-md 
hover:shadow-xl hover:-translate-y-2 transition-all duration-300 w-30 lg:w-56 font-sans"
            >
              <div className="relative w-full group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-28 md:w-full transition-opacity duration-300 group-hover:opacity-0"
                />
                <img
                  src={item.image2}
                  alt={item.title}
                  className="absolute top-0 left-0 w-28 md:w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <p className="capitalize text-center font-medium text-xs md:text-sm">
                {item.title}
              </p>
              <span
                className="font-bold text-(--text) text-sm md:text-sm
                        "
              >
                {item.price}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectedJewellery;
