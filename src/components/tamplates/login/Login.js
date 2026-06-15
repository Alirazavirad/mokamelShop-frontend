"use client";
import React, { useState } from "react";
import styles from "./login.module.css";
import Link from "next/link";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
function Login({ dark }) {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const loginHandler = async (e) => {
    e.preventDefault();
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, password }),
    });
    const data = await res.json();

    if (res.status == 200) {
      Swal.fire({
        title: "با موفقیت  وارد شدید",
        icon: "success",
        showConfirmButton: false,
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        position: "top-right",
      });
      await Cookies.remove("token");
      await Cookies.set("token", data.user.token, {
        path: "/",
        expires: 30,
      });
      router.replace("/");
      router.refresh();
    } else if (res.status == 404) {
      Swal.fire({
        title: "کاربری با این مشخصات وجود ندارد",
        icon: "error",
      });
    } else if (res.status == 400) {
      Swal.fire({
        title: "رمز عبور درست نمیباشد",
        icon: "error",
      });
    }
  };
  return (
    <div className="h-100">
      <div className="d-flex h-100">
        <div className="w-100 d-lg-block d-none" style={{ height: "100vh" }}>
          <img
            src="/img/Banner1.webp"
            className="w-100 d-lg-block d-none h-100"
            alt=""
          />
        </div>
        <div className={styles.all}>
          <form action="" className={styles.form}>
            <h3 className={dark ? "text-center text-dark" : "text-center"}>
              ورود
            </h3>
            <div className="d-flex flex-column gap-4 mt-4 pe-2">
              <div className={styles.parent} style={{ gap: "17px" }}>
                <label className={dark ? "text-dark" : ""}>شماره موبایل</label>
                <input
                  type="text"
                  className={styles.input}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="مثل 09171111111 "
                />
              </div>
              <div className={styles.parent} style={{ gap: "50px" }}>
                <label className={dark ? "text-dark" : ""}>رمز عبور </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.input}
                  placeholder="*****"
                />
              </div>
            </div>
            <div className="d-flex d-lg-block mt-3">
              <p className="pe-3 pt-3 text-danger fw-bolder">
                ایا حساب کاربری ندارید؟
              </p>
              <button
                className={`${styles.but} btn btn-info  me-3`}
                style={{ width: "90%" }}
              >
                <Link href={"/register"}>ثبت نام</Link>
              </button>
            </div>
            <button
              className="btn btn-danger me-3 mt-3"
              style={{ width: "90%" }}
              onClick={loginHandler}
            >
              ورود
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
