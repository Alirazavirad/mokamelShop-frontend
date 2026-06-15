"use client";
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faBars,
  faCartShopping,
  faClose,
  faHome,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./navbar.module.css";
import Link from "next/link";
import { Offcanvas } from "react-bootstrap";
import { useRouter } from "next/navigation";
import { BsMoon } from "react-icons/bs";
import Cookies from "js-cookie";
export default function Navbar({ dark }) {
  const [show, setShow] = useState(false);
  const [isDark, setTheme] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const Change = async () => {
    setTheme((prev) => !prev);
    const res = await fetch("/api/theme", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ theme: !isDark ? "dark" : "light" }),
    });
    router.refresh();
  };
  const token = Cookies.get("token");
  const [userinfo, setUserinfo] = useState();
  const getUser = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    setUserinfo(data.user);
  };

  useEffect(() => {
    if (token != undefined) {
      getUser();
    }
  }, [token]);
  
  return (
    <>
      <div className={styles.allNavsm}>
        <nav className={styles.nav}>
          <FontAwesomeIcon
            icon={faBars}
            className="fs-3 pe-2"
            style={{ cursor: "pointer" }}
            onClick={() => setShow(true)}
          />
          <div className={`${styles.right} `}>
            <img
              src="/img/shopLogo.webp"
              alt=""
              className={`pe-2 ${styles.img}`}
            />
          </div>
          <div className="ms-2  d-flex align-items-center">
            {/* <div className={styles.switch}>
              <label className={styles.switch3}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  onChange={Change}
                  checked={dark ? true : false}
                />
                <div className={styles.back}></div>
                <svg
                  className={styles.sun}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <path d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path>
                </svg>

                <svg
                  className={styles.moon}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 384 512"
                >
                  <path d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"></path>
                </svg>
              </label>
            </div> */}
            <button
              className="btn btn-outline-dark  d-lg-block p-2"
              style={{ fontSize: "12px", width: "5.6rem", height: "2.5rem" }}
            >
              {userinfo != undefined && userinfo?.role == "USER" && (
                <Link href={"/my-account"}>حساب کاربری</Link>
              )}
              {userinfo != undefined && userinfo?.role == "ADMIN" && (
                <Link href={"/p-admin"}>پنل ادمین</Link>
              )}
              {token == undefined && (
                <Link href={"/login"}>ورود || ثبت نام</Link>
              )}
            </button>
          </div>
        </nav>
        <div className="">
          <Link href={`/product/search/${search}`}>
            <FontAwesomeIcon
              icon={faSearch}
              className={isDark ? `${styles.icon} text-dark` : `${styles.icon}`}
              style={{ cursor: "pointer" }}
            />
          </Link>
          <input
            type="text"
            placeholder="جستجوی محصول"
            className={styles.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <hr />
      </div>
      <div className={styles.allNavlg}>
        <nav className={styles.nav}>
          <div className={`${styles.right} `}>
            <img src="/img/shopLogo.webp" alt="" className={`${styles.img}`} />
            <Link href={`/product/search/${search}`}>
              <FontAwesomeIcon
                icon={faSearch}
                className={
                  isDark ? `${styles.icon} text-dark` : `${styles.icon}`
                }
                style={{ cursor: "pointer" }}
              />
            </Link>
            <input
              type="text"
              placeholder="جستجوی محصول"
              className={`${styles.search}`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="d-flex ps-4 justify-content-between align-items-center gap-3">
            {/* <div className={styles.switch}>
              <label className={styles.switch3}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  onChange={Change}
                  checked={dark ? true : false}
                />
                <div className={styles.back}></div>
                <svg
                  className={styles.sun}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <path d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path>
                </svg>

                <svg
                  className={styles.moon}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 384 512"
                >
                  <path d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"></path>
                </svg>
              </label>
            </div> */}

            {userinfo != undefined && userinfo?.role == "USER" && (
              <button className="btn btn-outline-dark d-none d-lg-block">
                <Link href={"/my-account"}>حساب کاربری</Link>
              </button>
            )}
            {userinfo != undefined && userinfo?.role == "ADMIN" && (
              <button className="btn btn-outline-dark d-none d-lg-block">
                <Link href={"/my-account"}>پنل ادمین</Link>
              </button>
            )}
            {token == undefined && (
              <button className="btn btn-outline-dark d-none d-lg-block">
                <Link href={"/login"}>ورود || ثبت نام</Link>
              </button>
            )}
            <p className="fs-5 pt-2 text-info">|</p>
            <Link href={"/Cart"}>
              <FontAwesomeIcon icon={faCartShopping} className="fs-5" />
            </Link>
          </div>
        </nav>
      </div>

      <div className={`${styles.bott} d-none d-lg-block`}>
        <main className={styles.main}>
          <div className="">
            <ul className="d-flex gap-4">
              <li className={styles.bords}>
                <Link href="/" className={`ms-3 ${styles.words}`}>
                  خانه
                  <FontAwesomeIcon icon={faHome} className="me-1" />
                </Link>
              </li>

              <li className={styles.bords}>
                <Link href="/Ghesti" className={`ms-3 ${styles.words}`}>
                  خرید قسطی
                </Link>
              </li>
              <li className={styles.bords}>
                <Link href="/Magazine" className={`ms-3 ${styles.words}`}>
                  مجله مکمل شاپ
                  <FontAwesomeIcon icon={faArrowDown} className="me-1" />
                </Link>
              </li>
              <li className={styles.bords}>
                <Link href="/OrderP" className={`ms-3 ${styles.words}`}>
                  پیگیری سفارش
                </Link>
              </li>
              <li className={styles.bords}>
                <Link href="/Contact-us" className={`ms-3 ${styles.words}`}>
                  تماس با ما
                </Link>
              </li>
            </ul>
          </div>
        </main>
      </div>
      {show && (
        <Offcanvas
          show={show}
          onHide={() => setShow(false)}
          placement="end"
          responsive="sm"
          className={dark ? `${styles.offcanvassm}` : ""}
        >
          <Offcanvas.Header>
            <div className="d-flex justify-content-between align-items-center w-100">
              <img src="/img/shopLogo.webp" className="w-50" alt="" />
              <FontAwesomeIcon
                icon={faClose}
                className="fs-3"
                style={{ cursor: "pointer" }}
                onClick={() => setShow(false)}
              />
            </div>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className="w-100 mt-4">
              <ul className=" d-flex flex-column gap-2 w-100">
                <li className={dark ? `${styles.offc}` : `${styles.offc}`}>
                  <Link href={"/"}>
                    خانه <FontAwesomeIcon icon={faHome} />
                  </Link>
                </li>
                <li className={dark ? `${styles.offc2}` : `${styles.offc}`}>
                  <Link href={"/Ghesti"}>خرید اقساطی</Link>
                </li>
                <li className={dark ? `${styles.offc2}` : `${styles.offc}`}>
                  <Link href={"/Magazine"}>مجله مکمل شاپ</Link>
                </li>
                <li className={dark ? `${styles.offc2}` : `${styles.offc}`}>
                  <Link href={"/OrderP"}>پیگیری سفارش</Link>
                </li>
                <li className={dark ? `${styles.offc2}` : `${styles.offc}`}>
                  <Link href={"/Contact-us"}>تماس با ما</Link>
                </li>
              </ul>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      )}
    </>
  );
}
