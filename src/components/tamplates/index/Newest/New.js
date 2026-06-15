"use client";
import BoxCard from "@/components/modules/Card/BoxCard";
import Header from "@/components/modules/Header/Header";
import React, { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./products.module.css";
// import required modules
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function New({  dark }) {
    const [product,setProducts] = useState([])
    const getProducts = async () => {
      const res = await fetch("https://mokamelshop-backend-2.onrender.com/product")
      const data = await res.json()
      setProducts(data.products)
    }
    useEffect(() => {
      getProducts()
    },[])
  
  return (
    <div>
      <Header title="جدید ترین مکمل ها" href={"/product"} />

      <Swiper
        spaceBetween={40}
        autoplay={{
          stopOnLastSlide: false,
          delay: 1500,
          disableOnInteraction: true,
        }}
        navigation={true}
        modules={[Navigation, Autoplay]}
        width={100}
        className="mySwiper"
      >
        {product.sort((a,b) => b.id - a.id).map((item, index) => (
          <SwiperSlide key={index + 1} className={styles.swiper}>
            <BoxCard
              dark={dark}
              score={item.score}
              title={item.title}
              id={item.id}
              price={item.price}
              img={item.img}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
