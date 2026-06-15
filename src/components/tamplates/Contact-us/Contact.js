"use client";
import React, { useState } from "react";
import styles from "./Contact.module.css";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
function Contact() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const Send = async (event) => {
    event.preventDefault();
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/notif", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, phone, email, name, message }),
    });
    if (res.status == 200) {
      Swal.fire({
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        title: "با موفقیت ارسال شد",
        showConfirmButton: false,
        icon: "success",
        position: "top-right",
      });
      router.replace("/");
      router.refresh()
    }
  };
  return (
    <div className="pe-3">
      <h5>تماس با ما داروخانه اینترنتی مکمل شاپ</h5>
      <p>موسس داروخانه: دکتر رضوی </p>
      <p>روزهای کاری: شنبه الی پنج شنبه</p>
      <p>ساعات پاسخگویی :</p>
      <p>شنبه تا چهارشنبه: 08:30 الی 19:00</p>
      <p>پنج شنبه: 08:30 الی 12:30</p>
      <form action="">
        <div className={styles.input}>
          <label htmlFor="">نام</label>
          <input
            type="text"
            className="w-50 p-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className={styles.input}>
          <label htmlFor="">ایمیل</label>
          <input
            type="email"
            className="w-50 mt-4 p-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className={styles.input}>
          <label htmlFor="">موبایل</label>
          <input
            type="text"
            className="w-50 mt-4 p-1"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className={styles.input}>
          <label htmlFor="">موضوع</label>
          <input
            type="text"
            className="w-50 mt-4 p-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className={styles.input}>
          <label htmlFor="">پیغام</label>
          <textarea
            className="w-50 mt-4 p-1"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <div className="text-center pt-3">
          <button className="btn btn-danger" onClick={Send}>
            ارسال
          </button>
        </div>
      </form>
    </div>
  );
}

export default Contact;
