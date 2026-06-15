import Link from "next/link";
import React from "react";
import styles from "./Boxcard.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
function BoxCard({ img, price, title, score, id, dark }) {
  return (
    <div
      className={dark ? `${styles.Back} bg-dark` : `${styles.Back}`}
      style={{ height: "25rem" }}
    >
      <Link href={`/product/${id}`}>
        <img src={`https://mokamelshop-backend-2.onrender.com/${img}`} alt="" className={dark ? `${styles.img} ${styles.img2}` : `${styles.img}`} />
      </Link>
      <div className="details d-flex flex-column">
        <h2 className="text-end pe-3" style={{ fontSize: "16px" }}>
          {title}
        </h2>
        <div className="rate-area  ps-1">
          <div className="section d-flex align-items-center gap-1 text-end justify-content-end">
            <span>{score}</span>
            <FontAwesomeIcon icon={faStar} className="text-warning" />
          </div>
        </div>
        <div className="price ps-1">
          <div className="d-flex justify-content-between flex-row-reverse">
            <div className="d-flex align-items-center gap-2 justify-content-end">
              <p>{price?.toLocaleString()}</p>
              <p>تومان</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BoxCard;
