"use client";
import {
  faArrowUp,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import React from "react";
import styles from './footer.module.css'

function Footer() {
  const GoToUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <footer className=" pt-5 ">
      <hr />
      <div className="d-flex justify-content-between align-items-center p-4">
        <div className="d-flex flex-column ">
          <img src="/img/footer-logo.webp" style={{ width: "120px" }} alt="" />
          <div className="d-flex gap-2 fw-light">
            <p>تلفن پشتیبانی</p>
            <p>02128424575</p>
          </div>
        </div>
        <button className="btn btn-outline-dark" onClick={GoToUp}>
          برگشت به بالا <FontAwesomeIcon icon={faArrowUp} />
        </button>
      </div>
      <div className="d-none d-lg-flex justify-content-evenly p-5">
        <div className="d-flex flex-column align-items-center">
          <img src="/img/cash-on-delivery.svg" alt="" />
          <p>امکان پرداخت در محل برای تهران</p>
        </div>
        <div className="d-flex flex-column align-items-center">
          <img src="/img/days-return.svg" alt="" />
          <p>7 روز ضمانت بازگشت کالا</p>
        </div>
        <div className="d-flex flex-column align-items-center">
          <img src="/img/express-delivery.svg" alt="" />
          <p>ارسال با سریع ترین روش ممکن</p>
        </div>
        <div className="d-flex flex-column align-items-center">
          <img src="/img/original-products.svg" alt="" />
          <p>ضمانت اصل بودن کالا</p>
        </div>
        <div className="d-flex flex-column align-items-center">
          <img src="/img/support.svg" alt="" />
          <p>پاسخگویی تلفنی از ساعت 8:00 الی 21:00</p>
        </div>
      </div>
      <div className="d-none d-lg-flex  justify-content-evenly">
        <div className="d-flex flex-column ">
          <Link href={"/Ghesti"}> راهنمای خرید اقساطی</Link>
          <Link href={"/Magazine"}>مجله مکمل شاپ</Link>
          <Link href={"#"}>درباره ما</Link>
          <Link href={"#"}>نقشه سایت</Link>
        </div>
        <div className="d-flex flex-column ">
          <Link href={"/product"}>مکمل ورزشی</Link>
          <Link href={"#"}>روش های ارسال</Link>
          <Link href={"#"}>قوانین و مقررات</Link>
          <Link href={"/Contact-us"}>تماس با ما</Link>
        </div>
        <div className="d-none d-lg-flex flex-column ">
          <Link href={"/product"}>مکمل تقویتی</Link>
          <Link href={"#"}>مجوزها</Link>
          <Link href={"/Contact-us"}>ثبت شکایات در سایت</Link>
        </div>
        <div className="d-flex flex-column ">
          <h4> همراه ما باشید</h4>
          <div className=" d-flex align-items-center gap-5">
            <FontAwesomeIcon className="fs-3" icon={faEnvelope} />
            <FontAwesomeIcon className="fs-3" icon={faPhone} />
          </div>
        </div>
      </div>
      <div className={styles.hint}>
        <div className="d-flex  justify-content-evenly gap-5">
          <div className="d-flex flex-column ">
            <Link href={"/Ghesti"}> راهنمای خرید اقساطی</Link>
            <Link href={"/Magazine"}>مجله مکمل شاپ</Link>
            <Link href={"#"}>نقشه سایت</Link>
          </div>
          <div className="d-flex flex-column ">
            <Link href={"/product"}>مکمل ورزشی</Link>
            <Link href={"#"}>روش های ارسال</Link>
            <Link href={"#"}>قوانین و مقررات</Link>
            <Link href={"/Contact-us"}>تماس با ما</Link>
          </div>
          <div className="d-none d-lg-flex flex-column ">
            <Link href={"/product"}>مکمل تقویتی</Link>
            <Link href={"#"}>مجوزها</Link>
            <Link href={"/Contact-us"}>ثبت شکایات در سایت</Link>
          </div>
        </div>
        <div className="d-flex flex-column ">
          <h4> همراه ما باشید</h4>
          <div className=" d-flex align-items-center gap-5">
            <FontAwesomeIcon className="fs-3" icon={faEnvelope} />
            <FontAwesomeIcon className="fs-3" icon={faPhone} />
          </div>
        </div>
      </div>
      <hr />
      <div className={`pe-5 pt-3 d-flex ps-5 ${styles.dn}`}>
        <div>
          <h2 className="fw-bolder">داروخانه آنلاین مکمل شاپ</h2>
          <p>
            مکمل شاپ، بزرگترین و با سابقه ترین داروخانه آنلاین فروش انواع مکمل
            ورزشی و بدنسازی ایرانی و خارجی، مکمل های کودک و نوزاد، مکمل های
            تقویتی و دارای مجوز فروش اقلام غیر دارویی به شماره 143/1400/14113 از
            سازمان غذا و دارو با رويکردی نوين در فروش، فعاليت خود را آغاز کرده.
            فعاليت محوری ما به طور عمده فروش، مشاوره و اطلاع رسانی در مورد تمامی
            محصولات موجود در سایت می باشد.
          </p>
        </div>
        <div className={`pe-3 ${styles.enamad}`} style={{ paddingLeft: "12rem" }}>
          <button className="btn btn-outline-info">
            <img src="/img/enamad-original.png" alt="" />
          </button>
        </div>
      </div>
      <hr />
      <p className="text-center ">ساخته شده توسط علی رضوی</p>
    </footer>
  );
}

export default Footer;
