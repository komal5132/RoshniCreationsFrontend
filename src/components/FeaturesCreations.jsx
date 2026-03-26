import React from "react";
import decoration from "../assets/headUnderline.png";
import FeaturesCreationsImage from "../assets/FeaturesCreationsImages/FeaturesCreationsImage.png";
import { FeaturedProductsData } from "../assets/FeaturesCreationsData";

const FeaturesCreations = () => {
  return (
    <div className="hidden md:flex md:flex-col md:items-center md:mt-16">
      <div className="flex flex-col items-center gap-3 ">
        <div className="w-42 lg:w-72 flex flex-col items-center ">
          <h2 className="text-xl lg:text-2xl">Featured Creations</h2>
          <img src={decoration} alt="Heading Underline decoration" />
        </div>
        <div className="w-full flex flex-col md:flex-row gap-8 lg:gap-56">
          <div className="w-full md:w-1/2 lg:sticky lg:top-0 lg:h-screen flex items-center">
            <img className="w-full h-full" src={FeaturesCreationsImage} alt="FeaturesCreationsImage" />
          </div>
          <div className="w-full md:w-1/2 flex md:grid md:grid-cols-2 gap-6 lg:gap-8 overflow-x-auto md:overflow-visible">
            {FeaturedProductsData.map((item) => {
              console.log("item image", item.image);
              return (
                <div
                  key={item.id}
                  className="bg-white flex flex-col items-center gap-2 p-4 pt-4 rounded-lg shadow-md w-40 lg:w-56 flex-shrink-0 font-sans"
                >
                  <img src={item.image} alt={item.title} />
                  <p className="capitalize font-medium">{item.title}</p>
                  <span className="font-bold text-(--text) ">{item.price}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesCreations;
