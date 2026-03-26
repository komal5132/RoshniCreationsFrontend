import React from "react";
import { selectedJewelleryData } from "../assets/selectedJewelleryData";

const AllCollections = () => {
  return (
    <section className="py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-serif text-[#3E2C2C] leading-relaxed max-w-l ">
            We make it our business to bring you best quality pieces at a
            non-scary price
          </h2>

          {/* Big Background Letter */}
          <h1 className=" letter">A</h1>

          {/* Small Label */}
          {/* <p className="absolute bottom-2 left-6 text-sm text-gray-500 z-10">
            All Collections
          </p> */}
        </div>

        {/* RIGHT GRID */}
        <div className="grid grid-cols-2 gap-6 justify-items-center">
          {selectedJewelleryData.slice(0, 4).map((item) => {
            return (
              <div
                key={item.id}
                className="group bg-white flex flex-col items-center gap-1 p-2 rounded-lg shadow-md 
hover:shadow-xl hover:-translate-y-2 transition-all duration-300 w-30 lg:w-56 font-sans"
              >
                {/* Image Hover Swap */}
                <div className="relative w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img
                    src={item.image2}
                    alt={item.title}
                    className="absolute top-0 left-0 w-full opacity-0 
                    transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>

                {/* Title */}
                <p className="mt-3 text-sm font-medium text-[#3E2C2C]">
                  {item.title}
                </p>

                {/* Price */}
                <span className="text-sm font-bold text-black">
                  {item.price}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AllCollections;
