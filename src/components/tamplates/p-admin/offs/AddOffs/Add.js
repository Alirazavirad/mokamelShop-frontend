"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
function Add({ dark }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [maxUse, setMaxUse] = useState("");
  const [percent, setPercent] = useState("");
  const Send = async (event) => {
    event.preventDefault();
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/off", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code, percent, maxUse }),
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
      router.push("/p-admin/offs");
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
              <label className={dark ? "text-dark" : ""}>کد</label>
              <input
                type="text"
                className={styles.input}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "18px" }}
            >
              <label className={dark ? "text-dark" : ""}>درصد تخفیف</label>
              <input
                type="text"
                className={styles.input}
                value={percent}
                onChange={(e) => setPercent(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "18px" }}
            >
              <label className={dark ? "text-dark" : ""}>حداکثر استفاده</label>
              <input
                type="text"
                className={styles.input}
                value={maxUse}
                onChange={(e) => setMaxUse(e.target.value)}
              />
            </div>
            <div className="col-12 d-flex  justify-content-center pt-3 pb-3">
              <button className=" btn btn-success" onClick={Send}>
                ثبت محصول
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Add;
