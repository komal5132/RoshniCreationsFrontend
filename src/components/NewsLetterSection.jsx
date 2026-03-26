import React from "react";
import necklace from "../assets/pinkNecklace.png";

const NewsLetterSection = () => {
  return (
    <section className="w-full flex justify-center mt-16">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-8 px-6">
        {/* Left Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={necklace}
            alt="Necklace"
            className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] object-contain"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif text-[#3b2f2f] leading-tight mb-6">
            Where Elegance <br /> Reaches Your Inbox
          </h1>

          <p className="text-sm md:text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
            Discover Curated Jewellery Launches, Premium Designs, Special Offers
            & Styling Inspiration
          </p>

          {/* Email Input */}
          <div className="flex w-full max-w-md border border-pink-400 rounded-md overflow-hidden mx-auto md:mx-0">
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 px-5 py-3 outline-none text-gray-700"
            />
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 font-medium transition ">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsLetterSection;
