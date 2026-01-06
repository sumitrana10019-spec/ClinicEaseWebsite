import React from 'react';
import {Swiper,SwiperSlide} from 'swiper/react';
import 'swiper/css';
import {Autoplay} from 'swiper/modules';
import Banner1 from '../../assets/banner1.png';
import Banner2 from '../../assets/banner2.png';
import Banner3 from '../../assets/banner3.png';
import Banner4 from '../../assets/banner4.jpg';

const Slider = () => {
    const images = [Banner1,Banner2,Banner3,Banner4]
  return (
    <>
    <Swiper modules={[Autoplay]}
    spaceBetween={10}
    slidesPerView={1}
    loop={true}
    autoplay={{delay:2000, disableOnInteraction:false}}>
        {images.map((d,i) => (
            <SwiperSlide key={i}>
                <img src={d} alt="bannerimages" style={{height:'580px',width:'100%'}} />
            </SwiperSlide>
        ))}

    </Swiper>
    </>
  )
}

export default Slider;