"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
function Main() {
  const router = useRouter();

  const [orders, setOrders] = useState([]);
  const getAll = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/order/all");
    const data = await res.json();
    setOrders(data.orders);
  };
  useEffect(() => {
    getAll();
  }, []);
  const deleteOrder = async (id) => {
    const res = await fetch(`https://mokamelshop-backend-2.onrender.com/order/${id}`, {
      method: "DELETE",
    });
    if (res.status == 200) {
      location.reload();
    }
  };

  return (
    <>
      <div className={styles.tb1}>
        <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
          <h3>سفارشات</h3>
        </div>
        {!orders?.length ? (
          <p className=" alert alert-danger me-3 mt-4 ms-4">
            سفارشی موجود نمیباشد
          </p>
        ) : (
          <div className={styles.prof}>
            <div className="pe-3">
              <table className={`table table-hover`}>
                <thead>
                  <tr>
                    <th scope="col">شناسه</th>
                    <th scope="col">کاربر</th>
                    <th scope="col">محصول</th>
                    <th scope="col">تعداد</th>
                    <th scope="col">قیمت</th>
                    <th scope="col">وضعیت</th>
                    <th scope="col">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((item, index) => (
                    <tr key={index + 1}>
                      <th>{index + 1}</th>
                      <td>{item.user.name}</td>

                      <td>{item.products.map((item) => item.product.title)}</td>
                      <td>{item.products.map((item) => item.count)}</td>
                      <td>
                        {item.products.map((item) =>
                          (item.product.price * item.count).toLocaleString()
                        )}
                      </td>
                      <td>در حال ارسال</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteOrder(item.id)}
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
          <h3>سفارشات</h3>
        </div>
        {!orders?.length ? (
          <p className=" alert alert-danger me-3 mt-4 ms-4">
            سفارشی موجود نمیباشد
          </p>
        ) : (
          <div className={styles.prof}>
            <div className="pe-3">
              <table className={`table table-hover`}>
                <thead>
                  <tr>
                    <th scope="col">کاربر</th>
                    <th scope="col">محصول</th>
                    <th scope="col">تعداد</th>
                    <th scope="col">قیمت</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((item, index) => (
                    <tr key={index + 1}>
                      <td>{item.user.name}</td>

                      <td>{item.products.map((item) => item._id.title)}</td>
                      <td>{item.products.map((item) => item.count)}</td>
                      <td>
                        {item.products.map((item) =>
                          (item._id.price * item.count).toLocaleString()
                        )}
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
