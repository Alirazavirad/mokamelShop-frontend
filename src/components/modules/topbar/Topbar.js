import React from "react";
import styles from "./topbar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
function Topbar({ user, dark }) {
  const date = new Date();

  return (
    <div className={dark ? `${styles.back} bg-info` : `${styles.back}`}>
      <FontAwesomeIcon icon={faBars} className="fs-4" />
      <p className="d-none d-lg-block">{date.toLocaleDateString("fa-IR")}</p>
      <div className="d-flex align-items-center ps-3 gap-2">
        <img
          src={user.img ? `https://mokamelshop-backend-2.onrender.com/${user?.img}` : "/comment/head.png"}
          className="rounded-4 "
          style={{ width: "2rem" }}
          alt=""
        />
        <p className="position-relative " style={{ top: "9px" }}>
          {user?.name}
        </p>
      </div>
    </div>
  );
}

export default Topbar;
