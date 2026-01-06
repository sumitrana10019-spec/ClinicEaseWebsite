import React from 'react';
import './WhyChoose.css';
import Image1 from '../../../assets/tab1.png';
import Image2 from '../../../assets/tab3.png';
import Image3 from '../../../assets/tab2.png';

const WhyChoose = () => {
  return (
    <>
    <h1 className="text-center mt-5">Why Choose Us?</h1> 
    <div className="row why-container">
        <div className="col-md-3">
            <img src={Image1} alt="image1" width={'150px'} />
            <h2>Personalize Excellence</h2>
            <p>Personalize Excellence reflects our commitment to patient-first care. From booking appointments to follow-ups,
               ClinicEase ensures every individual receives thoughtful, tailored healthcare with comfort, clarity, and compassion.</p>
        </div>
        <div className="col-md-3">
            <img src={Image2} alt="image2" width={'150px'} />
            <h2>Trusted Care</h2>
            <p>At ClinicEase, your health is our top priority. We combine expert medical care with compassion,
               ensuring every patient feels heard, supported, and safe.</p>
        </div>
        <div className="col-md-3">
            <img src={Image3} alt="image3" width={'150px'} />
            <h2>Empowering Wellness Journey</h2>
            <p>At ClinicEase, we guide you every step of the way toward better health.
               With trusted care and personalized attention, we make your wellness journey seamless and empowering.</p>
        </div>
    </div>
    </>
  );
}

export default WhyChoose;