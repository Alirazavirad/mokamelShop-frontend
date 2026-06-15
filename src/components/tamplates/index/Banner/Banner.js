"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import styles from './banner.module.css'
// import required modules
import { Navigation, Autoplay } from "swiper/modules";

function Banner() {
  return (
    <Swiper
      rewind={true}
      loop={true}
      autoplay={{ delay: 1500 }}
      modules={[Autoplay]}
      className="mySwiper pt-sm-0 pt-lg-3 pb-5 home-slider"
    >
      <SwiperSlide>
        <img src="/img/Banner1.webp" className={styles.banners} />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/img/Banner2.webp" className={styles.banners} />
      </SwiperSlide>
    </Swiper>
  );
}
export default Banner;
