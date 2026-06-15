"use client";
import React from "react";
import styles from "./main.module.css";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
function Main({ products }) {
  const router = useRouter();
  const token = Cookies.get("token");
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/user/cart/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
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
  const Send = async (event) => {
    event.preventDefault();
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/order", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json()
    console.log({data});
    
    if (res.ok) {
      Swal.fire({
        toast: true,
        title: "ُسفارش با موفقیت ثبت شد",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
        position: "top-right",
      });
      location.reload();
    }
  };
  console.log({ products });

  return (
    <div>
      <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
        <h3>سبد خرید</h3>
      </div>
      {!products.length ? (
        <p className=" alert alert-danger">سبد خرید خالی است</p>
      ) : (
        <>
          <div className={styles.prof}>
            <div className="pe-3">
              <table className={`table table-hover`}>
                <thead>
                  <tr>
                    <th scope="col">شناسه</th>
                    <th scope="col">محصول</th>
                    <th scope="col">تعداد</th>
                    <th scope="col">قیمت</th>
                    <th scope="col">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {products?.map((item, index) => (
                    <tr key={index + 1}>
                      <th scope="row">{index + 1}</th>
                      <td>{item.product.title}</td>
                      <td>{item.count}</td>
                      <td>
                        {(item.product.price * item.count).toLocaleString()}{" "}
                        تومان{" "}
                      </td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={(event) => Delete(event, item.product.id)}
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
          <div className="text-center">
            <button
              className="btn btn-primary"
              onClick={(event) => Send(event)}
            >
              ثبت سفارش
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Main;
