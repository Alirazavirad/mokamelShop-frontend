"use client";
import React, { useState } from "react";
import styles from "./sidebar.module.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAddressCard,
  faBasketShopping,
  faHeart,
  faHome,
  faHomeAlt,
  faPowerOff,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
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
      if (result.isConfirmed) {
        Cookies.remove("token")
        router.push("/")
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
              selected == "info"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"info"}
            onClick={() => setSelect("info")}
          >
            <Link href={"/my-account"} className={styles.main}>
              <FontAwesomeIcon icon={faUser} />
              <p>پروفایل</p>
            </Link>
          </li>
          <li
            className={
              selected == "change"
                ? `${styles.lis} ${styles.click}`
                : `${styles.lis}`
            }
            value={"change"}
            onClick={() => setSelect("change")}
          >
            <Link href={"/my-account/edit"} className={styles.main}>
              <FontAwesomeIcon icon={faAddressCard} />
              <p style={{ width: "2.5rem" }}> ویرایش مشخصات</p>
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
            <Link href={"/my-account/orders"} className={styles.main}>
              <FontAwesomeIcon icon={faBasketShopping} />
              <p style={{ width: "2.5rem" }}>سفارشات</p>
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
