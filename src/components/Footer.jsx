/* eslint-disable no-unused-vars */
import React from "react";
import logo from "../assets/rclogo.png";
import { RiInstagramFill } from "react-icons/ri";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center mt-16">
      <div className="flex flex-col items-center gap-4">
        <div className="w-40">
          <img className="w-full" src={logo} alt="Roshni Creations Logo" />
        </div>
        <div className="flex gap-10 md:gap-44 text-center">
          <div className="flex flex-col items-center md:items-start p-5 gap-2">
            <h3 className="text-sm md:text-xl font-medium">Quick Links</h3>
            <ul className="text-xs flex flex-col items-center md:items-start gap-1 md:gap-3">
              <li>Home</li>
              <li>Shop</li>
              <li>About Us</li>
              <li>Jewellery Care</li>
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-start p-5 gap-2">
            <h3 className="text-sm md:text-xl font-medium">Customer Care</h3>
            <ul className="text-xs flex flex-col items-center md:items-start gap-1 md:gap-3">
              <li>FAQs</li>
              <li>Shipping & Delivery</li>
              <li>Order Tracking</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className="hidden md:flex flex-col items-center md:items-start p-5 gap-2">
            <h3 className="text-xl font-medium">Company & Policies</h3>
            <ul className="flex flex-col items-center gap-3">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Refund Policy</li>
              <li>Payment Methods</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 max-w-6xl w-full px-6">
          <motion.span
            initial={{ x: -200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-8xl text-[#E9DADF]  justify-start"
          >
            Small details{" "}
          </motion.span>
          <div className="flex flex-row gap-4 text-xl justify-center">
            <RiInstagramFill />
            <FaFacebookSquare />
            <FaLinkedin />
          </div>
          <motion.span
            initial={{ x: 200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-8xl text-[#E9DADF] text-end "
          >
            Timeless sparkle
          </motion.span>
        </div>
        <div className="">
          <p className="text-center text-sm md:text-base px-4">
            Copyright © 2026 Roshni Creations. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
