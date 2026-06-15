"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
function Main() {
  const [offs, setOffs] = useState([]);
  const router = useRouter();
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف کد تخفیف اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showCancelButton: true,
      cancelButtonText: "کنسل",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/off/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          Swal.fire({
            toast: true,
            timer: 1500,
            timerProgressBar: true,
            title: "با موفقیت حذف شد",
            showConfirmButton: false,
            icon: "success",
            position: "top-right",
          });
          location.reload();
        }
      }
    });
  };
  const getOffs = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/off");
    const data = await res.json();
    
    setOffs(data.offs);
  };
  useEffect(() => {
    getOffs();
  }, []);
  return (
    <>
      <div className={styles.tb1}>
        <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
          <h3>تخفیفات</h3>
          <button className="btn btn-secondary">
            <Link href={"/p-admin/offs/AddOffs"} className="text-light">
              اضافه کد تخفیف
            </Link>
          </button>
        </div>
        {!offs?.length ? (
          <p className=" alert alert-danger me-3 mt-4 ms-4">
            کد تخفیفی موجود نمیباشد
          </p>
        ) : (
          <div className={styles.prof}>
            <div className="pe-3">
              <table className={`table table-hover`}>
                <thead>
                  <tr>
                    <th scope="col">شناسه</th>
                    <th scope="col">کد</th>
                    <th scope="col">درصد</th>
                    <th scope="col">حداکثر مجاز</th>
                    <th scope="col">استفاده شده</th>
                    <th scope="col">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {offs.map((item, index) => (
                    <tr key={index + 1}>
                      <th scope="row">{index + 1}</th>
                      <td>{item.code}</td>
                      <td>{item.percent}</td>
                      <td>{item.maxUse}</td>
                      <td>{item.uses}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={(event) => Delete(event, item.id)}
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>{" "}
            </div>
          </div>
        )}
      </div>
      <div className={styles.tb2}>
        <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
          <h3>تخفیفات</h3>
          <button className="btn btn-secondary">
            <Link href={"/p-admin/offs/AddOffs"} className="text-light">
              اضافه کد تخفیف
            </Link>
          </button>
        </div>
        {!offs?.length ? (
          <p className=" alert alert-danger me-3 mt-4 ms-4">
            کد تخفیفی موجود نمیباشد
          </p>
        ) : (
          <div className={styles.prof}>
            <div className="pe-3">
              <table className={`table table-hover`}>
                <thead>
                  <tr>
                    <th scope="col">کد</th>
                    <th scope="col">درصد</th>
                    <th scope="col">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {offs.map((item, index) => (
                    <tr key={index + 1}>
                      <td>{item.code}</td>
                      <td>{item.percent}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={(event) => Delete(event, item.id)}
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>{" "}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Main;
