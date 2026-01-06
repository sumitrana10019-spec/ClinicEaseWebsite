import React from 'react';
import './ShortIntro.css';
import { Link } from 'react-router';
import ImageHos from '../../../assets/ImageHos.jpg'

const ShortIntro = () => {
  return (
    <>
    <div className="intro-container">
        <div className="row">
            <div className="col-md-6 img-container">
                <img src={ImageHos} alt="hosimage" className="hos-image" />
            </div>
            <div className="col-md-5 info-container">
                <h1>ClinicEase</h1>
                <h6>Care You Can Trust</h6>
                <p>ClinicEase is dedicated to creating a healing environment where patients feel cared for, respected, and confident in their treatment. Our team of skilled medical professionals works with compassion and precision to ensure every patient receives personalized care in a comfortable and supportive setting.</p>
                <p>At ClinicEase, we believe healthcare should be accessible, trustworthy, and centered around the patient. By combining expert medical professionals, state-of-the-art facilities, and a commitment to compassionate service, we aim to deliver a seamless and reassuring healthcare experience for everyone who walks through our doors.</p>
                <Link to="/doctors" style={{textDecoration:"none",color:"inherit"}}>
                <button className="btn btn-primary">Book Appointment Now</button>
                </Link>

            </div>
        </div>
    </div>
    </>
  )
}

export default ShortIntro