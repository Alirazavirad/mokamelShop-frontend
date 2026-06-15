"use client";
import Header from "@/components/modules/Header/Header";
import ReadingCard from "@/components/modules/ReadingCard/ReadingCard";
import React from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./reading.module.css";
function Reading({ article,dark }) {
  return (
    <div>
      <Header title="خواندنی ها" href={"/Magazine"} />
      <Swiper
        className="mySwiper"
        spaceBetween={25}
        width={200}
        autoplay={{
          stopOnLastSlide: false,
          delay: 1500,
          disableOnInteraction: true,
        }}
        modules={[Autoplay]}
      >
        {article.map((item, index) => (
          <SwiperSlide key={index + 1} className={`${styles.swiper}`}>
            <ReadingCard id={item._id} dark={dark} img={item.img} title={item.title} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Reading;
