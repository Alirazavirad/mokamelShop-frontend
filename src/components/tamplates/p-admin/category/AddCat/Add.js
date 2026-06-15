"use client";
import React, { useState } from "react";
import styles from "./main.module.css";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
function Add({ dark }) {
  const [title, setTitle] = useState("");
  const [img, setImg] = useState({});
  const router = useRouter();
  const Send = async (event) => {
    event.preventDefault();
    const formdata = new FormData();
    formdata.append("title", title);
    formdata.append("img", img);

    const res = await fetch("https://mokamelshop-backend-2.onrender.com/category", {
      method: "POST",
      body: formdata,
    });
    console.log(await res.json());

    if (res.status == 200) {
      Swal.fire({
        title: "دسته بندی با موفقیت اضافه کردید",
        icon: "success",
        showConfirmButton: false,
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        position: "top-right",
      });
      router.replace("/p-admin/categories");
      router.refresh();
    } else {
      Swal.fire({
        icon: "error",
        title: "خطا",
      });
      router.refresh();
    }
  };
  return (
    <div>
      <div className="pt-4 pe-3">
        <h3>اضافه دسته بندی</h3>
        <form
          action=""
          className={dark ? `${styles.prof} bg-light` : `${styles.prof}`}
        >
          <div className="row  pt-3">
            <div
              className={`${styles.inps} col-6 d-flex align-items-center gap-3 mb-4`}
            >
              <label className={dark ? "text-dark" : "text-light"}>عنوان</label>
              <input
                type="text"
                className={styles.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center gap-4 mb-4`}
            >
              <label className={dark ? "text-dark" : "text-light"}>عکس</label>
              <input
                type="file"
                className={
                  dark ? `${styles.input} text-dark` : `${styles.input}`
                }
                onChange={(e) => setImg(e.target.files[0])}
              />
            </div>
            <div className="col-12 d-flex  justify-content-center pt-3 pb-3">
              <button onClick={Send} className=" btn btn-success">
                ثبت دسته بندی
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Add;
