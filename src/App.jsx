import React from "react";
import Home from "./pages/HomePage/Home";
import CustomCursor from "./components/CustomCursor";
import { Route, Router, Routes } from "react-router-dom";
import AboutPage from "./pages/AboutPage/AboutPage";
import JewelleryCare from "./pages/JewelleryCare/JewelleryCare";
import Shop from "./pages/Shop/Shop";

const App = () => {
  return (
    <div>
      <CustomCursor/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/jewelleryCare" element={<JewelleryCare/>}/>
        <Route path="/shop" element={<Shop/>}/>
      </Routes>
      
    </div>
  );
};

export default App;
