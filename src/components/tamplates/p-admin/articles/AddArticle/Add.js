"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
function Add({ dark }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [img, setImg] = useState("");
  const [Desc, setDesc] = useState("");
  const Send = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("img", img);
    formData.append("Desc", Desc);

    const res = await fetch("https://mokamelshop-backend-2.onrender.com/article", {
      method: "POST",
      body: formData,
    });
    if (res.ok) {
      Swal.fire({
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        title: "با موفقیت اضافه شد",
        showConfirmButton: false,
        icon: "success",
        position: "top-right",
      });
      router.replace("/p-admin/articles");
      router.refresh();
    }
  };

  return (
    <div>
      <div className="pt-4 pe-3">
        <h3>اضافه مقاله</h3>
        <form
          action=""
          className={dark ? `${styles.prof} bg-light` : `${styles.prof}`}
        >
          <div className="row  pt-3">
            <div className={`${styles.inps} col-6 d-flex align-items-center gap-3 mb-4`}>
              <label className={dark ? "text-dark" : ""}>عنوان</label>
              <input
                type="text"
                className={styles.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "18px" }}
            >
              <label className={dark ? "text-dark" : ""}>توضیحات</label>
              <textarea
                type="text"
                className={styles.input}
                value={Desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>
            <div className={`${styles.inps} col-6 d-flex align-items-center gap-4 mb-4`}>
              <label className={dark ? "text-dark" : ""}>عکس</label>
              <input
                type="file"
                className={
                  dark ? `${styles.input} text-dark` : `${styles.input}`
                }
                onChange={(e) => setImg(e.target.files[0])}
              />
            </div>
            <div className="col-12 d-flex  justify-content-center pt-3 pb-3">
              <button className=" btn btn-success" onClick={Send}>
                ثبت مقاله
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Add;
