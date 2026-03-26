import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import AboutPageCarousal from '../../components/AboutPageCarousal'
import DesignerSection from '../../components/DesignerSection'
import OurStorySection from '../../components/OurStorySection'
import ValuesPhilosophySection from '../../components/ValuesPhilosophySection'
import EButton from '../../components/EButton'
import AllCollections from '../../components/AllCollections'

const AboutPage = () => {
  return (
    <div>
      <Navbar/>
      <AboutPageCarousal/>
      <DesignerSection/>
      <OurStorySection/>
      <ValuesPhilosophySection/>
      <EButton/>
      <AllCollections/>
      <Footer/>
    </div>
  )
}

export default AboutPage