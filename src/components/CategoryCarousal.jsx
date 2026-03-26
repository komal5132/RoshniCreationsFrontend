import React from "react";
import image1 from "../assets/CategoryCarousalImages/CC1.png";
import image2 from "../assets/CategoryCarousalImages/CC2.png";
import image3 from "../assets/CategoryCarousalImages/CC3.png";
import image4 from "../assets/CategoryCarousalImages/CC4.png";
import image5 from "../assets/CategoryCarousalImages/CC5.png";

const CategoryCarousal = () => {
  return (
    <div className="flex justify-center mt-4 md:mt-16 lg:mt-20 px-4">
      <div className="grid grid-cols-3 max-w-7xl w-full">
        {/* BIG IMAGE */}
        <div className="relative row-span-2">
          <img
            src={image1}
            alt="category"
            className="w-full h-full object-cover"
          />

          <button className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-(--buttons) text-white px-3 py-2 md:px-8 md:py-3 text-sm md:text-lg rounded-md">
            Explore
          </button>
        </div>

        {/* SMALL IMAGE 1 */}
        <div className="relative">
          <img
            src={image2}
            alt="category"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-(--buttons) text-white px-4 lg:px-10 py-2 text-xs md:text-sm lg:text-xl rounded-md">
            Explore
          </button>
        </div>

        {/* SMALL IMAGE 2 */}
        <div className="relative">
          <img
            src={image3}
            alt="category"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-(--buttons) text-white px-4 lg:px-10 py-2 text-xs md:text-sm lg:text-xl rounded-md">
            Explore
          </button>
        </div>

        {/* SMALL IMAGE 3 */}
        <div className="relative">
          <img
            src={image4}
            alt="category"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-(--buttons) text-white px-4 lg:px-10 py-2 text-xs md:text-sm lg:text-xl rounded-md">
            Explore
          </button>
        </div>

        {/* SMALL IMAGE 4 */}
        <div className="relative">
          <img
            src={image5}
            alt="category"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-(--buttons) text-white px-4 lg:px-10 py-2 text-xs md:text-sm lg:text-xl rounded-md">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryCarousal;
