import React from "react";
import style from "./reding.module.css";
import Link from "next/link";
function ReadingCard({ img, title, dark,id }) {
  return (
    <div className={style.back}>
      <Link className="w-100" href={`/Magazine/${id}`}>
        <img
          src={img}
          className={dark ? `${style.img2}` : `${style.img}`}
          alt=""
        />
        <p className="pt-2 pe-3 " style={{ fontSize: "16px" }}>
          {title}
        </p>
      </Link>
    </div>
  );
}

export default ReadingCard;
