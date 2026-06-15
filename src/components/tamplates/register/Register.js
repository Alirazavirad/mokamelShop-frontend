"use client";
import React, { useState } from "react";
import styles from "./login.module.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { redirect, useRouter } from "next/navigation";
import Cookies from "js-cookie";
function Register({ dark }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUserName] = useState("");
  const [phone, setPhone] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [Passrep, setPassrep] = useState("");
  const [isShow, setIsShow] = useState(false);
  const [isShowrep, setIsShowrep] = useState(false);
  const register = async (event) => {
    event.preventDefault();
    const user = {
      name,
      username,
      phone,
      email,
      password,
    };
    if (user.password !== Passrep) {
      Swal.fire({
        title: "رمز عبور و تکرار ان متفاوت است",
        icon: "error",
      });
    } else {
      const res = await fetch("https://mokamelshop-backend-2.onrender.com/user/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      const data = await res.json();

      if (res.status == 200) {
        Swal.fire({
          title: "با موفقیت ثبت نام شدید",
          icon: "success",
          showConfirmButton: false,
          toast: true,
          timer: 1500,
          timerProgressBar: true,
          position: "top-right",
        });
        await Cookies.set("token", data.user.token, {
          path: "/",
          expires: 30,
        });
        router.replace("/");
        router.refresh();
      } else if (res.status == 400) {
        Swal.fire({
          title: "نام کاربری یا شماره تلفن قبلا وجود دارد",
          icon: "error",
        });
      }
    }
  };
  return (
    <div className="h-100">
      <div className="d-lg-flex d-block h-100">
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
              ثبت نام
            </h3>
            <div className="d-flex flex-column gap-4 mt-4 pe-2">
              <div className={`${styles.parent} `} style={{ gap: "10px" }}>
                <label className={dark ? "text-dark" : ""}>
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  className={styles.input}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className={`${styles.parent} `} style={{ gap: "40px" }}>
                <label className={dark ? "text-dark" : ""}>شماره موبایل</label>
                <input
                  type="text"
                  className={styles.input}
                  style={{ marginRight: "30px" }}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className={styles.parent} style={{ gap: "90px" }}>
                <label className={dark ? "text-dark" : ""}>ایمیل</label>
                <input
                  type="text"
                  className={styles.input}
                  style={{ marginRight: "79px" }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className={`${styles.parent} `} style={{ gap: "60px" }}>
                <label className={dark ? "text-dark" : ""}>نام کاربری</label>
                <input
                  type="text"
                  className={styles.input}
                  style={{ marginRight: "51px" }}
                  value={username}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>
              <div className={`${styles.parent} `} style={{ gap: "65px" }}>
                <label className={dark ? "text-dark" : ""}>رمز عبور </label>
                <div>
                  <input
                    type={isShow ? "text" : "password"}
                    className={`${styles.input}`}
                    style={{ marginRight: "37px" }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {isShow ? (
                    <FontAwesomeIcon
                      icon={faEye}
                      onClick={() => setIsShow((prev) => !prev)}
                      className={
                        dark ? `${styles.icon} text-dark` : `${styles.icon}`
                      }
                      style={{ left: "27px", top: "2px", cursor: "pointer" }}
                    />
                  ) : (
                    <FontAwesomeIcon
                      icon={faEyeSlash}
                      onClick={() => setIsShow((prev) => !prev)}
                      className={styles.icon}
                      style={{ left: "27px", top: "2px", cursor: "pointer" }}
                    />
                  )}
                </div>
              </div>
              <div className={`${styles.parent}`} style={{ gap: "34px" }}>
                <label className={dark ? "text-dark" : ""}>
                  تکرار رمز عبور
                </label>
                <div>
                  <input
                    type={isShowrep ? "text" : "password"}
                    className={styles.input}
                    value={Passrep}
                    onChange={(e) => setPassrep(e.target.value)}
                    style={{ marginRight: "5px" }}
                  />
                  {isShowrep ? (
                    <FontAwesomeIcon
                      icon={faEye}
                      onClick={() => setIsShowrep((prev) => !prev)}
                      className={styles.icon}
                      style={{ cursor: "pointer" }}
                    />
                  ) : (
                    <FontAwesomeIcon
                      icon={faEyeSlash}
                      onClick={() => setIsShowrep((prev) => !prev)}
                      className={styles.icon}
                      style={{ cursor: "pointer" }}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="d-lg-block d-flex">
              <p className="pe-3 pt-3 text-danger fw-bolder">
                ایا حساب کاربری دارید؟
              </p>
              <button className={`${styles.but}  btn btn-info  me-3`}>
                <Link href={"/login"}>ورود</Link>
              </button>
            </div>
            <button
              className="btn btn-success me-3 mt-3"
              style={{ width: "90%" }}
              onClick={register}
            >
              ثبت نام
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
