import MagazineCart from "@/components/modules/MagazineCart/MagazineCart";
import React from "react";
import styles from "./magazine.module.css";
function Magazine({ dark, articles }) {
  return (
    <div className="pt-4">
      <h5 className="pe-3">مجله مکمل شاپ</h5>
      <div className="d-flex justify-content-end ps-4">
        <p>بازدید: 52653</p>
      </div>
      <div className={`${styles.row} pe-3`} style={{ gap: "1.3rem" }}>
        {articles.map((item) => (
          <MagazineCart img={item.img} id={item._id} title={item.title} dark={dark} />
        ))}
      </div>
    </div>
  );
}

export default Magazine;
