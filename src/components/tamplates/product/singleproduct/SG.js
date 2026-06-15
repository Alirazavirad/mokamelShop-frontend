"use client"
import Header from '@/components/modules/Header/Header';
import React from 'react'
import { BsMailbox } from 'react-icons/bs';
import { GoShieldCheck } from 'react-icons/go';
import { Swiper } from 'swiper/react';
import styles from './style.module.css'
import { Autoplay } from 'swiper/modules';
function SG({dark}) {
    return (
        <>
          <div className={` row pt-5 mb-4`}>
            <div className={`${styles.pr} col-7 pe-5`}>
              <div className="w-100 d-flex justify-content-center">
                {/* <img src={img} className="mt-3" style={{ width: "45%" }} alt="" /> */}
              </div>
              <div className="d-flex justify-content-between align-items-center">
                {/* <h3>{title}</h3> */}
                {/* <p>{price.toLocaleString()}تومان</p> */}
              </div>
              <div className="d-flex gap-1 mt-2">
                <p>وزن : </p>
                {/* <p>{weight}</p> */}
              </div>
              <div className="pb-3 d-flex justify-content-end">
                <div
                  className="btn-group"
                  style={{ border: "2px solid black", backgroundColor: "#eee" }}
                >
                  <button
                    className="btn "
                    // onClick={() => setCount((prev) => prev + 1)}
                  >
                    +
                  </button>
                  {/* <button className="btn ">{count < 0 ? 0 : count}</button> */}
                  <button
                    className="btn "
                    // onClick={() => setCount((prev) => prev - 1)}
                  >
                    -
                  </button>
                </div>
              </div>
              <p className=" p-0">
                گینر یا مس گینر حاوی تقریبا ۲۰ درصد پروتئین و ۸۰ درصد کربوهیدرات
                است؛ همچنین گینر مقدار بالایی کالری دارد که این کالری باعث افزایش
                وزن در افراد لاغراندام می شود. مکمل گینر برای کسانی است که
                نمی‌توانند کالری، پروتئین، کربوهیدرات و چربی کافی برای افزایش وزن و
                ساخت عضلات دریافت کنند. گینر علاوه‌بر افزایش حجم توده عضلانی، باعث
                افزایش میزان چربی بدن نیز خواهد شد. گاهی اوقات در ترکیبات پودر گینر
                علاوه‌بر پروتئین، کربوهیدرات و چربی، مواد معدنی و ویتامین‌ها نیز
                یافت می‌شوند.
              </p>
            </div>
            <div className="col-4 me-5">
              <div className={styles.check}>
                <div className="d-flex align-items-center justify-content-start pe-4 mt-3 gap-4">
                  {/* <img src={img} style={{ width: "15%" }} alt="" /> */}
                  {/* <p className={dark ? "text-dark" : "text-light"}>{title}</p> */}
                </div>
                <div className="d-flex mt-4  pe-4 text-primary">
                  <p className={dark ? "text-dark" : "text-light"}>دسته بندی :</p>
                  {/* <p className={dark ? "text-dark" : "text-light"}>{Desc}</p> */}
                </div>
                <hr className=" me-4 m-0 pb-3" style={{ width: "90%" }} />
                <div className="d-flex  align-items-center gap-2  pe-4 ">
                  <GoShieldCheck className="text-success fs-5 mb-3" />
                  <p className={dark ? "text-dark" : "text-light"}>
                    تاریخ انقضا :{" "}
                  </p>
                  <p className={dark ? "text-dark" : "text-light"}>06/2025</p>
                </div>
                <hr className=" me-4 m-0 pb-3" style={{ width: "90%" }} />
                <div className=" gap-2 d-flex align-items-center pe-4">
                  <BsMailbox
                    className={dark ? "fs-5 mb-3 text-dark" : "fs-5 mb-3"}
                  />
                  <p className={dark ? "text-dark" : "text-light"}>مکمل شاپ</p>
                </div>
                <div className=" gap-2 d-flex align-items-center pe-4">
                  <img src="/snapp-pay.svg" className=" mb-3" alt="" />
                  <p className="text-info">
                    {" "}
                    ۴ قسط ماهانه ۳۷۲٬۵۰۰ تومانی با اسنپ پی! (بدون کارمزد)
                  </p>
                </div>
                <div
                  className="mt-3 pb-3"
                  style={{ borderBottom: "1px solid #eee" }}
                >
                  <div className="d-flex justify-content-between flex-row-reverse">
                    <p
                      className={
                        dark
                          ? "fs-5 text-start ps-4 text-dark"
                          : "fs-5 text-start ps-4"
                      }
                    >
                      {/* {price2 < 0 ? 0 : price2.toLocaleString()} تومان */}
                    </p>
                    <div className="d-flex pe-4 gap-1">
                      <p className={dark ? "text-dark" : "text-light"}>تعداد : </p>
                      <p className={dark ? "text-dark" : "text-light"}>
                        {/* {count < 0 ? 0 : count} */}
                      </p>
                    </div>
                  </div>
                  <div className="d-flex gap-2 justify-content-center align-items-center">
                    <label htmlFor="">طعم :</label>
                    <select name="" id="" className="w-75 p-1">
                      <option value="chocolate">شکلات</option>
                    </select>
                  </div>
                </div>
                <div className="d-flex justify-content-center pt-3 pb-3">
                  <button
                    className="btn btn-danger  w-75"
                    // onClick={(event) => Send(event, [{ _id: idd, count: count }])}
                  >
                    اضافه به سبد خرید
                  </button>
                </div>
              </div>
            </div>
          </div>
          <hr className="mt-5" />
          <div>
            <Header title={"محصولات مرتبط"} href={"/"} />
            <Swiper
              className="mySwiper"
              width={100}
              spaceBetween={40}
              autoplay={{
                stopOnLastSlide: false,
                delay: 1500,
                disableOnInteraction: true,
              }}
              modules={[Autoplay]}
            >
              {/* {Related.map((item, index) => (
                <SwiperSlide key={index + 1} className={`${styles.swiper}`}>
                  <BoxCard
                    img={item.img}
                    id={item._id}
                    dark={dark}
                    title={item.title}
                    score={item.score}
                    price={item.price}
                  />
                </SwiperSlide>
              ))} */}
            </Swiper>
          </div>
        </>
      );
    }

export default SG