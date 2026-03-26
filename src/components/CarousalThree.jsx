/* eslint-disable no-unused-vars */
import React from "react";
import ourStoryBtn from "../assets/ourStoryBtn.png";
import { motion } from "framer-motion";
import "./DynamicButton.css";

const CarousalThree = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full">
      <div className="flex flex-col relative mt-16 max-w-6xl w-full">
        <motion.span
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-6xl md:text-9xl text-[#E9DADF]  justify-start"
        >
          Jewellery
        </motion.span>
        <div className="w-2xs md:w-xl lg:w-2xl m-auto">
          <p className="lg:text-3xl text-center leading-relaxed ">
            Explore how our premium jewellery collections are thoughtfully
            designed with quality, elegance, and lasting style in mind.
          </p>
          <div className="relative flex justify-center items-center">
            <h1 className="letter">O</h1>
            <p className="absolute lg:top-30 lg:text-2xl font-semibold text-(--text)">
              Our Story
            </p>
          </div>
        </div>
        <motion.span
          initial={{ x: 200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-6xl md:text-9xl text-[#E9DADF] text-end absolute top-5/6 lg:top-124 right-0"
        >
          Collection
        </motion.span>
      </div>
    </div>
  );
};

export default CarousalThree;
