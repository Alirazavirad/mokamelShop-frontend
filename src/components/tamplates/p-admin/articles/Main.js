"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
function Main() {
  const [articles, setArticles] = useState([]);
  const router = useRouter();
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف مقاله اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showCancelButton: true,
      cancelButtonText: "کنسل",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/article/${id}`, {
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
  const getArticles = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/article");
    const data = await res.json();
    setArticles(data.articles);
  };
  useEffect(() => {
    getArticles()
  },[])
  return (
    <div>
      <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
        <h3>مقالات</h3>
        <button className="btn btn-secondary">
          <Link href={"/p-admin/articles/AddArticle"} className="text-light">
            اضافه مقاله
          </Link>
        </button>
      </div>
      {!articles.length ? (
        <p className=" alert alert-danger me-3 mt-4 ms-4">
          مقاله ای موجود نمیباشد
        </p>
      ) : (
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
                {articles.map((item, index) => (
                  <tr key={index + 1}>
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
      )}
    </div>
  );
}

export default Main;
