"use client";
import React, { useEffect, useState } from "react";
import styles from "./offer.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import OffCart from "@/components/modules/offCart/OffCart";
import { Autoplay } from "swiper/modules";

function Offer({ dark, }) {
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
    <div className="pb-2">
      <section className={styles.back}>
        <div className="">
          <Swiper
            className="mySwiper"
            spaceBetween={20}
            width={100}
            autoplay={{
              stopOnLastSlide: false,
              delay: 1500,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
          >
            <SwiperSlide className={styles.swiper}>
              <div className="d-flex flex-column col-10">
                <img src="/offer/text-off.svg" alt="" className="w-100" />
                <img
                  src="/offer/box-off-copy11.webp"
                  alt=""
                  className="w-100"
                />
              </div>
            </SwiperSlide>
            {product.map((item) => (
              <SwiperSlide key={item._id} className={styles.swiper}>
                <OffCart
                  dark={dark}
                  img={item.img}
                  title={item.title}
                  id={item.id}
                  price={item.price}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
}

export default Offer;
