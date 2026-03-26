import React from "react";
import Home from "./pages/HomePage/Home";
import CustomCursor from "./components/CustomCursor";
import { Route, Router, Routes } from "react-router-dom";
import AboutPage from "./pages/AboutPage/AboutPage";
import JewelleryCare from "./pages/JewelleryCare/JewelleryCare";

const App = () => {
  return (
    <div>
      <CustomCursor/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/jewelleryCare" element={<JewelleryCare/>}/>
      </Routes>
      
    </div>
  );
};

export default App;
