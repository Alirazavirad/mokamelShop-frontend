import React from "react";
import styles from './wish.module.css'
function WishCard({dark}) {
  return (
    <div className={`${styles.crd} card pe-3`} style={{ width: "24%" }}>
      <div className="d-flex justify-content-center">
        <img
          src="/img/Mk.webp"
          className="card-img-top w-75"
          alt="..."
        />
      </div>
      <div className="card-body">
        <h5 className="card-title">گینر دوبیس</h5>
        <div className="d-flex justify-content-between">
          <p className={dark ? 'text-dark' : ""}>قیمت</p>
          <div className="d-flex gap-1">
            <p className={dark ? 'text-dark' : ""}>2,710,100</p>
            <p className={dark ? 'text-dark' : ""}>تومان</p>
          </div>
        </div>
        <div className="d-flex justify-content-around gap-2">
          <button className="btn btn-danger" style={{fontSize : "12px"}} >حذف از علاقه مندی ها</button>
          <button className="btn btn-success">خرید</button>
        </div>
      </div>
    </div>
  );
}

export default WishCard;
