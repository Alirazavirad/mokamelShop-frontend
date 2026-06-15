"use client";
import React, { useState } from "react";
import styles from "./sidebar.module.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAddressCard,
  faBasketShopping,
  faBook,
  faBookBookmark,
  faHeart,
  faHome,
  faHomeAlt,
  faPercent,
  faPowerOff,
  faShoppingBag,
  faTicket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
function Sidebar({ select }) {
  const router = useRouter()
  const [selected, setSelect] = useState(select);
  const Logout = async (event) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از خروج خود اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showDenyButton: true,
      denyButtonText: "خیر",
      denyButtonColor: "red",
    }).then(async (result) => {
      if (result.value) {
        const res = await fetch("/api/auth/signout");
        if (res.status == 200) {
          Swal.fire({
            toast: true,
            timer: 1500,
            timerProgressBar: true,
            title: "با موفقیت خارج شدید",
            showConfirmButton: false,
            icon: "success",
            position : "top-right"
          });
          router.replace('/')
        }
      }
    });
  };
  return (
    <div className={styles.sidebar}>
      <div className="w-100">
        <ul className=" ps-0 d-flex flex-column gap-2">
          <li className={styles.active}>
            <Link href={"/"} className={styles.main}>
              <FontAwesomeIcon icon={faHome} />
              <p style={{ width: "3.7rem" }}>صفحه اصلی</p>
            </Link>
          </li>
          <li
            className={
              selected == "users"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"users"}
            onClick={() => setSelect("users")}
          >
            <Link href={"/p-admin"} className={styles.main}>
              <FontAwesomeIcon icon={faUser} />
              <p>کاربران</p>
            </Link>
          </li>
          <li
            className={
              selected == "products"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"products"}
            onClick={() => setSelect("products")}
          >
            <Link href={"/p-admin/products"} className={styles.main}>
              <FontAwesomeIcon icon={faShoppingBag} />
              <p style={{ width: "2.5rem" }}>محصولات</p>
            </Link>
          </li>
          <li
            className={
              selected == "cats"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"cats"}
            onClick={() => setSelect("cats")}
          >
            <Link href={"/p-admin/categories"} className={styles.main}>
              <FontAwesomeIcon icon={faBookBookmark} />
              <p style={{ width: "2.5rem" }}>دسته بندی ها</p>
            </Link>
          </li>
          <li
            className={
              selected == "orders"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"orders"}
            onClick={() => setSelect("orders")}
          >
            <Link href={"/p-admin/orders"} className={styles.main}>
              <FontAwesomeIcon icon={faBasketShopping} />
              <p style={{ width: "2.5rem" }}>سفارشات</p>
            </Link>
          </li>
          <li
            className={
              selected == "articles"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"articles"}
            onClick={() => setSelect("articles")}
          >
            <Link href={"/p-admin/articles"} className={styles.main}>
              <FontAwesomeIcon icon={faBook} />
              <p>مجله ها </p>
            </Link>
          </li>
          <li
            className={
              selected == "offs"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"offs"}
            onClick={() => setSelect("offs")}
          >
            <Link href={"/p-admin/offs"} className={styles.main}>
              <FontAwesomeIcon icon={faPercent} />
              <p>تخفیفات</p>
            </Link>
          </li>
          <li
            className={
              selected == "notifs"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"notifs"}
            onClick={() => setSelect("notifs")}
          >
            <Link href={"/p-admin/notifs"} className={styles.main}>
              <FontAwesomeIcon icon={faTicket} />
              <p>پیغام ها </p>
            </Link>
          </li>
          <li className={styles.lis}>
            <button
              className={`${styles.main} border-0 bg-transparent  `}
              style={{ paddingRight: "26px" }}
              onClick={Logout}
            >
              <FontAwesomeIcon icon={faPowerOff} />
              <p>خروج</p>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
