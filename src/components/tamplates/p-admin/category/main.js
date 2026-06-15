"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Link from "next/link";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
function Main() {
  const [cats, setCats] = useState([]);
  const router = useRouter();
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/category/${id}`, {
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
  const getCat = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/category");
    const data = await res.json();
    setCats(data.cats);
  };
  useEffect(() => {
    getCat();
  }, []);
  if (cats)
    return (
      <div>
        <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
          <h3>دسته بندی ها</h3>
          <button className="btn btn-secondary">
            <Link
              href={"/p-admin/categories/AddCategory"}
              className="text-light"
            >
              اضافه دسته بندی{" "}
            </Link>
          </button>
        </div>
        <div className={styles.prof}>
          <div className="pe-3">
            <table className={`table table-hover`}>
              <thead>
                <tr>
                  <th scope="col">شناسه</th>
                  <th scope="col">عنوان</th>
                  <th scope="col">حذف</th>
                </tr>
              </thead>
              <tbody>
                {cats.map((item, index) => (
                  <tr>
                    <th scope="row">{index + 1}</th>
                    <td>{item.title}</td>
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
      </div>
    );
}

export default Main;
