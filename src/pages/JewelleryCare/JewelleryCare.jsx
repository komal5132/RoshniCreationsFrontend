import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import JewelleryCareCarousal from '../../components/JewelleryCareCarousal'
import WhyCare from '../../components/WhyCare'
import CaringTipsSection from '../../components/CaringTipsSection'
import DoDontSection from '../../components/DoDontSection'
import TravelCareSection from '../../components/TravelCareSection'

const JewelleryCare = () => {
  return (
    <div>
        <Navbar/>
        <JewelleryCareCarousal/>
        <WhyCare/>
        <CaringTipsSection/>
        <DoDontSection/>
        <TravelCareSection/>
        <Footer/>
    </div>
  )
}

export default JewelleryCare