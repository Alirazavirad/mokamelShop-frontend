import React from "react";
import styles from "./card.module.css";
import Link from "next/link";
function MagazineCart({ dark, img, title,id }) {
  return (
    <div
      className={dark ? `${styles.all} card bg-dark` : `${styles.all} card `}
    >
      <Link href={`/Magazine/${id}`}>
        <img src={img} className="card-img-top" alt="" />
      </Link>
      <div className="card-body">
        <p>{title}</p>
      </div>
    </div>
  );
}

export default MagazineCart;
