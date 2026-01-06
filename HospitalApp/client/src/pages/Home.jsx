import React from 'react'
import Slider from '../components/Slider/Slider.jsx';
import Facility from '../components/Static/Facility/Facility.jsx';
import ShortIntro from '../components/Static/ShortIntro/ShortIntro.jsx';
import WhyChoose from '../components/Static/WhyChoose/WhyChoose.jsx';
import ContactMessage from '../components/Static/ContactMessage/ContactMessage.jsx';
import PatientReviews from '../components/Static/PatientReviews/PatientReviews.jsx';

const Home = () => {
  return (
    <>
    {/* slider */}
    <Slider />
    {/* facility */}
    <Facility />
    {/* intro */}
    <ShortIntro />
    {/* why choose us */}
    <WhyChoose />
    {/* testimonial */}
    <PatientReviews />
    {/* contact */}
    <ContactMessage />
    </>
  )
}

export default Home;