"use client";
import React, { useState } from "react";
import styles from "./style.module.css";
import { GoShieldCheck } from "react-icons/go";
import { BsMailbox } from "react-icons/bs";
import Header from "@/components/modules/Header/Header";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import BoxCard from "@/components/modules/Card/BoxCard";
import { Autoplay } from "swiper/modules";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
function Pr({ img, Desc, price, title, idd, weight, Related, dark }) {
  const [count, setCount] = useState(1);
  const price2 = price * count;
  const router = useRouter();
  const token = Cookies.get("token");
  const Send = async (event) => {
    event.preventDefault();
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user/cart", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productid: idd, count }),
    });
    const data = await res.json();

    if (res.status == 200) {
      Swal.fire({
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        title: "با موفقیت  به سبد خرید اضافه شد",
        showConfirmButton: false,
        icon: "success",
        position: "top-right",
      });
      router.replace("/Cart");
      router.refresh();
    } else {
      Swal.fire({
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        title: "خطا لطفا وارد شوید",
        showConfirmButton: false,
        icon: "error",
        position: "top-right",
      });
      router.replace("/login");
      router.refresh();
    }
  };

  return (
    <>
      <div className={`${styles.mPr}  row pt-5 mb-4`}>
        <div className={`${styles.pr} col-7 pe-5`}>
          <div className="w-100 d-flex justify-content-center">
            <img
              src={`https://mokamelshop-backend-2.onrender.com/${img}`}
              className="mt-3"
              style={{ width: "45%" }}
              alt=""
            />
          </div>
          <div
            className={`${styles.prc} d-flex justify-content-between align-items-center`}
          >
            <h3>{title}</h3>
            <p>{price.toLocaleString()}تومان</p>
          </div>
          <div className="d-flex gap-1 mt-2">
            <p>وزن : </p>
            <p>{weight}</p>
          </div>
          <div className="pb-3 d-flex justify-content-end">
            <div
              className="btn-group"
              style={{ border: "2px solid black", backgroundColor: "#eee" }}
            >
              <button
                className="btn "
                onClick={() => setCount((prev) => prev + 1)}
              >
                +
              </button>
              <button className="btn ">{count < 0 ? 0 : count}</button>
              <button
                className="btn "
                onClick={() => setCount((prev) => prev - 1)}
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
        <div className={`${styles.pr2} col-4 me-5`}>
          <div className={styles.check}>
            <div className="d-flex align-items-center justify-content-start pe-4 mt-3 gap-4">
              <img
                src={`https://mokamelshop-backend-2.onrender.com/${img}`}
                style={{ width: "15%" }}
                alt=""
              />
              <p>{title}</p>
            </div>
            <div className="d-flex mt-4  pe-4 text-primary">
              <p>دسته بندی :</p>
              <span> {"  "}</span>
              <p>{Desc}</p>
            </div>
            <hr className=" me-4 m-0 pb-3" style={{ width: "90%" }} />
            <div className="d-flex  align-items-center gap-2  pe-4 ">
              <GoShieldCheck className="text-success fs-5 mb-3" />
              <p>تاریخ انقضا : </p>
              <p>06/2025</p>
            </div>
            <hr className=" me-4 m-0 pb-3" style={{ width: "90%" }} />
            <div className=" gap-2 d-flex align-items-center pe-4">
              <BsMailbox className={"fs-5 mb-3"} />
              <p>مکمل شاپ</p>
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
                <p className={"fs-5 text-start ps-4"}>
                  {price2 < 0 ? 0 : price2.toLocaleString()} تومان
                </p>
                <div className="d-flex pe-4 gap-1">
                  <p>تعداد : </p>
                  <p>{count < 0 ? 0 : count}</p>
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
                onClick={(event) => Send(event)}
              >
                اضافه به سبد خرید
              </button>
            </div>
          </div>
        </div>
      </div>
      <hr className="mt-5" />
      <div>
        <Header title={"محصولات مرتبط"} href={"/product"} />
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
          {Related.map((item, index) => (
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
          ))}
        </Swiper>
      </div>
    </>
  );
}

export default Pr;
