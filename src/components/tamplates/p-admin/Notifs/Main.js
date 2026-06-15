"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
function Main() {
  const router = useRouter();
  const showBody = (event, body) => {
    event.preventDefault();
    Swal.fire({
      title: body,
    });
  };
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showCancelButton: true,
      cancelButtonText: "کنسل",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/notif/${id}`, { method: "DELETE" });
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
         location.reload()
        }
      }
    });
  };
  const [notifs, setNotifs] = useState([]);
  const getNotifs = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/notif");
    const data = await res.json();
    setNotifs(data.notifs);
  };
  useEffect(() => {
    getNotifs();
  }, []);
  console.log({notifs});
  
  return (
    <div>
      <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
        <h3>پیغام ها </h3>
      </div>
      {!notifs.length ? (
        <p className=" alert alert-danger me-3 mt-4 ms-4">
          پیغامی موجود نمیباشد
        </p>
      ) : (
        <div className={styles.prof}>
          <div className="pe-3">
            <table className={`table table-hover`}>
              <thead>
                <tr>
                  <th scope="col">شناسه</th>
                  <th scope="col">عنوان</th>
                  <th scope="col">نام</th>
                  <th scope="col">شماره موبایل</th>
                  <th scope="col">ایمیل</th>
                  <th scope="col">پیغام</th>
                  <th scope="col">حذف</th>
                </tr>
              </thead>
              <tbody>
                {notifs.map((item, index) => (
                  <tr key={index + 1}>
                    <th scope="row">{index + 1}</th>
                    <td>{item.title}</td>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.email}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        onClick={(event) => showBody(event, item.message)}
                      >
                        مشاهده
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={(event) => Delete(event, item._id)}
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
  );
}

export default Main;
