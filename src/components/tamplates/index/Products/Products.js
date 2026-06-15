"use client";
import Header from "@/components/modules/Header/Header";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./products.module.css";
import BoxCard from "@/components/modules/Card/BoxCard";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
function Products({ dark, id }) {
  const [product, setProducts] = useState([]);
  const getProducts = async () => {
    if (id != undefined) {
      const res = await fetch(`https://mokamelshop-backend-2.onrender.com/product/cat/${id}`);
      const data = await res.json();
      setProducts(data.products);
    } else {
      const res = await fetch(`https://mokamelshop-backend-2.onrender.com/product`);
      const data = await res.json();
      setProducts(data.products);
    }
  };
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <Header title={"انواع مکمل  ورزشی"} href={"/product"} />
      <Swiper
        className="mySwiper"
        width={100}
        navigation={true}
        spaceBetween={40}
        autoplay={{
          stopOnLastSlide: false,
          delay: 1500,
          disableOnInteraction: true,
        }}
        modules={[Navigation, Autoplay]}
      >
        {product.map((item, index) => (
          <SwiperSlide key={index + 1} className={`${styles.swiper}`}>
            <BoxCard
              img={item.img}
              dark={dark}
              id={item.id}
              title={item.title}
              score={item.score}
              price={item.price}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Products;
