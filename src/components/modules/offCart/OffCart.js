import React from "react";
import styles from "./offcart.module.css";
import Link from "next/link";
function OffCart({ dark, img, title, price ,id}) {
  return (
      <div className={dark ? `${styles.back} bg-dark` : `${styles.back}`}>
        <div className="d-flex justify-content-center align-items-center">
          <Link href={`/product/${id}`}>
            <img
              src={`https://mokamelshop-backend-2.onrender.com/${img}`}
              className={
                dark
                  ? "object-fit-cover text-center bg-transparent mt-2"
                  : "object-fit-cover text-center mt-2"
              }
              style={{ width: "9rem", height: "13rem" }}
              alt=""
            />
          </Link>
        </div>
        <p className="me-2 mt-2">{title}</p>
        <div className="price d-flex justify-content-between p-2">
          <div className={styles.off}>
            <p>15%</p>
          </div>
          <div className="d-flex gap-2">
            <p>{price.toLocaleString()}</p>
            <p>تومان</p>
          </div>
        </div>
      </div>
  );
}

export default OffCart;
