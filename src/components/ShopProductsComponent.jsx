import React from "react";
import { shopData } from "../assets/ShopPageData";

const ShopProductsComponent = () => {
  return (
    <section className="mt-16 md:mt-24 lg:mt-36">
      <div className="w-full py-10 px-4 sm:px-6 md:px-10 flex flex-col gap-15">
        {shopData.map((section) => (
          <div key={section.id} className="max-w-6xl mx-auto">
            {/* HERO SECTION */}
            <div className="flex justify-center mb-6">
              <div className="relative flex justify-center items-center">
                {/* BACK SHAPE */}
                <div
                  className="
        absolute -z-10 
        top-7 sm:top-8 md:top-10
        w-[260px] h-[140px]
        sm:w-[400px] sm:h-[200px]
        md:w-[550px] md:h-[260px]
        lg:w-[650px] lg:h-[300px]
        bg-[#c8a99b] 
        rounded-xl
      "
                ></div>

                {/* IMAGE */}
                <img
                  src={section.heroImg}
                  alt={section.title}
                  className="
        w-40 
        sm:w-52 
        md:w-64 
        lg:w-72 
        rounded-xl 
        object-cover
      "
                />
              </div>
            </div>

            {/* TITLE */}
            <h2 className="text-center text-lg md:text-xl font-medium text-gray-800 mb-6">
              {section.title}
            </h2>

            {/* PRODUCTS GRID */}
            <div className="w-full flex flex-wrap justify-center gap-2 lg:gap-28 ">
              {section.categoryData.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="group bg-white flex flex-col items-center gap-1 p-2 rounded-lg shadow-md 
          hover:shadow-xl hover:-translate-y-2 transition-all duration-300 w-30 lg:w-56 font-sans"
                  >
                    <div className="relative w-full group">
                      <img
                        src={item.productImg}
                        alt={item.productName}
                        className="w-28 md:w-full transition-opacity duration-300 group-hover:opacity-0"
                      />
                      {/* <img
                      src={item.image2}
                      alt={item.title}
                      className="absolute top-0 left-0 w-28 md:w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    /> */}
                    </div>
                    <p className="capitalize text-center font-medium text-xs md:text-sm">
                      {item.productName}
                    </p>
                    <span
                      className="font-bold text-(--text) text-sm md:text-sm
                                  "
                    >
                      {item.productPrice}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* BUTTON */}
            <div className="flex justify-center mt-8">
              <button
                className="
              bg-pink-500 hover:bg-pink-600 
              text-white 
              px-6 py-2 
              rounded-md 
              text-sm sm:text-base
              transition
            "
              >
                View All
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopProductsComponent;
