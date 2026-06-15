"use client";
import { useRouter } from "next/navigation";
import React from "react";
import Swal from "sweetalert2";
import styles from "./style.module.css";
function Table({ users }) {
  const router = useRouter();
  const Change = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      input: "text",
      inputLabel: "شماره تلفن",
      confirmButtonText: "تغییر اطلاعات",
    }).then(async (value) => {
      if (value.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/user/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ phone: value.value }),
        });
        const data = await res.json();
        console.log(data);

        if (res.status == 200) {
          Swal.fire({
            toast: true,
            timer: 1500,
            timerProgressBar: true,
            title: "با موفقیت تغییر داده شد",
            showConfirmButton: false,
            icon: "success",
            position: "top-right",
          });
          location.reload();
        } else if (res.status == 499) {
          Swal.fire({
            title: "شماره در سیستم موجود میباشد",
            icon: "error",
          });
          router.refresh();
        }
      }
    });
  };
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف کاربر اطمینان داری؟",
      icon: "question",
      showDenyButton: true,
      denyButtonText: "خیر",
      denyButtonColor: "red",
      confirmButtonText: "بله",
    }).then(async (result) => {
      if (result) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/user/${id}`, {
          method: "DELETE",
        });
        if (res.status == 200) {
          Swal.fire({
            toast: true,
            timer: 1500,
            timerProgressBar: true,
            title: "با موفقیت  حذف شد",
            showConfirmButton: false,
            icon: "success",
            position: "top-right",
          });
          location.reload();
        }
      }
    });
  };
  const Ban = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از بن کاربر اطمینان داری؟",
      icon: "question",
      showDenyButton: true,
      denyButtonText: "خیر",
      denyButtonColor: "red",
      confirmButtonText: "بله",
    }).then(async (result) => {
      if (result) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/user/ban/${id}`, {
          method: "PATCH",
        });
        const data = await res.json();
        if (res.status == 200) {
          Swal.fire({
            toast: true,
            timer: 1500,
            timerProgressBar: true,
            title: "با موفقیت  بن شد",
            showConfirmButton: false,
            icon: "success",
            position: "top-right",
          });
          location.reload();
        }
      }
    });
  };
  return (
    <>
      <div className={`${styles.tb1} `}>
        <table className={` table table-hover `}>
          <thead>
            <tr>
              <th scope="col">شناسه</th>
              <th scope="col">نام</th>
              <th scope="col">ایمیل</th>
              <th scope="col">شماره تلفن</th>
              <th scope="col">ویرایش</th>
              <th scope="col">حذف</th>
              <th scope="col">بن</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item, index) => (
              <tr key={index + 1}>
                <th scope="row">{index + 1}</th>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>
                  <button
                    className=" btn btn-info"
                    onClick={(event) => Change(event, item.id)}
                  >
                    ویرایش
                  </button>
                </td>
                <td>
                  <button
                    className=" btn btn-danger"
                    onClick={(event) => Delete(event, item.id)}
                  >
                    حذف
                  </button>
                </td>
                <td>
                  <button
                    className=" btn btn-warning"
                    onClick={(event) => Ban(event, item.id)}
                  >
                    بن
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.tb2}>
        <table className={` table table-hover  `}>
          <thead>
            <tr>
              <th scope="col">شناسه</th>
              <th scope="col">نام</th>
              <th scope="col">حذف</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item, index) => (
              <tr key={index + 1}>
                <th scope="row">{index + 1}</th>
                <td>{item.name}</td>
                <td>
                  <button
                    className=" btn btn-danger"
                    onClick={(event) => Delete(event, item.id)}
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Table;
