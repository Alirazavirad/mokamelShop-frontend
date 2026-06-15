import React from "react";
import styles from "./miniBox.module.css";
import Link from "next/link";
function MiniBox({title,img,id}) {
  
  return (
    <div className={`col-lg-2 ${styles.smPr} pt-4`}>
      <Link
        href={`/category/${id}`}
        className="d-flex flex-column gap-4 align-items-center justify-content-center"
      >
        <img src={`https://mokamelshop-backend-2.onrender.com/${img}`} className="object-fit-fill w-100" />
        <p className="fs">{title}</p>
      </Link>
    </div>
  );
}

export default MiniBox;
