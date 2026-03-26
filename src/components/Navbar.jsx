import React from "react";
import logo from "../assets/rclogo.png";
import { MdSearch } from "react-icons/md";
import { IoPersonSharp } from "react-icons/io5";
import { BsHandbagFill } from "react-icons/bs";
import { IoReorderThreeSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full px-5 py-2 bg-transparent z-50">
      <div className="w-full flex justify-between items-center md:justify-around md:items-center">
        <ul className="hidden sm:flex gap-6 lg:gap-8 sm:text-xl lg:text-2xl lg:font-medium cursor-pointer">
          <Link to={"/shop"}>
            <li
              className="relative inline-block cursor-pointer
after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
after:bottom-0 after:h-[2px] after:w-0 after:bg-[#E91E63]
after:transition-all after:duration-300
hover:after:w-full"
            >
              Shop
            </li>
          </Link>
          {/* <li className="hidden lg:flex">Gifting</li> */}
          {/* <li className="hidden lg:flex">Kids</li> */}
          <Link to={"/about"}>
            <li
              className="relative inline-block cursor-pointer
after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
after:bottom-0 after:h-[2px] after:w-0 after:bg-[#E91E63]
after:transition-all after:duration-300
hover:after:w-full"
            >
              About Us
            </li>
          </Link>
          <Link to={"/jewelleryCare"}>
            <li
              className="relative inline-block cursor-pointer
after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
after:bottom-0 after:h-[2px] after:w-0 after:bg-[#E91E63]
after:transition-all after:duration-300
hover:after:w-full"
            >
              Jewellery Care
            </li>
          </Link>
        </ul>
        <Link to={"/"}><img className="w-12 md:w-20 lg:w-36 lg:h-32" src={logo} alt="logo" /></Link>
        
        <ul className="hidden sm:flex gap-8 justify-center items-center sm:text-xl lg:text-2xl lg:font-medium cursor-pointer">
          <li
            className="hidden lg:flex relative inline-block cursor-pointer
after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
after:bottom-0 after:h-[2px] after:w-0 after:bg-[#E91E63]
after:transition-all after:duration-300
hover:after:w-full"
          >
            Contact Us
          </li>
          <li>
            <MdSearch />
          </li>
          <li>
            <IoPersonSharp />
          </li>
          <li>
            <BsHandbagFill />
          </li>
        </ul>
        <IoReorderThreeSharp className="text-lg md:hidden cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;
