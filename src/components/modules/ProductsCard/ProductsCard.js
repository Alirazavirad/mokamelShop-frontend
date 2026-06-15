import Link from "next/link";
import React from "react";
import styles from "./pr.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
function ProductsCard({ img, title, price, dark, id, score }) {
  
  return (
    <div className={`${styles.pre} col-3`}>
      <div
        className={`${styles.pr} card d-flex flex-column align-items-center`}
        style={{ width: "15rem" }}
      >
        
        <Link href={`/product/${id}`} className="text-center">
          <img src={`https://mokamelshop-backend-2.onrender.com/${img}`} className="card-img-top " style={{ width: "8rem" }} />
        </Link>
        <div className="card-body">
          <p className="text-dark">{title}</p>
        </div>
        <div className="d-flex justify-content-start flex-row-reverse mb-2">
          {Array(score)
            .fill()
            .map((item) => (
              <FontAwesomeIcon icon={faStar} color="yellow" />
            ))}
          {Array(5 - score)
            .fill()
            .map((item) => (
              <FontAwesomeIcon icon={faStar} color="" />
            ))}
        </div>
        <div>
          <p className={dark ? "text-dark" : ""}>قیمت : {price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductsCard;
