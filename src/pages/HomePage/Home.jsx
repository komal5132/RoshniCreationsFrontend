import React from "react";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import SelectedJewellery from "../../components/SelectedJewellery";
import CaraousalOne from "../../components/CaraousalOne";
import CarousalTwo from "../../components/CarousalTwo";
import CarousalThree from "../../components/CarousalThree";
import CategoryCarousal from "../../components/CategoryCarousal";
import FeaturesCreations from "../../components/FeaturesCreations";
import CarousalFour from "../../components/CarousalFour";
import EButton from "../../components/EButton";
import HappyCustomers from "../../components/HappyCustomers";
import NewsLetterSection from "../../components/NewsLetterSection";
import Footer from "../../components/Footer";

const Home = () => {
  return (
    <div>
      <div className="relative">
        <Navbar />
        <HeroSection />
      </div>
      <SelectedJewellery/>
      <CaraousalOne/>
      <CarousalTwo/>
      <CarousalThree/>
      
      <CategoryCarousal/>
      <FeaturesCreations/>
      <CarousalFour/>
      <EButton/>
      {/* <HappyCustomers/> */}
      <NewsLetterSection/>
      <Footer/>
    </div>
  );
};

export default Home;
