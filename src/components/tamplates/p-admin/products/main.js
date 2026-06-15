"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Link from "next/link";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
 function Main() {
  const [pr,setProduct] = useState([])
  const router = useRouter();
  const showBody = (event, body) => {
    event.preventDefault();
    Swal.fire({
      text: body,
    });
  };
  const changePrice = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      input: "number",
      inputLabel: "قیمت محصول",
      showCancelButton: true,
      confirmButtonText: "تغییر",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/product/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ price: result.value }),
        });
        const data = await res.json()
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
          location.reload()
        } else if (res.status == 401) {
          Swal.fire({
            title: "لطفا مبلغ را وارد کنید",
            icon: "warning",
          });
        }
      }
    });
  };
  const Delete = async (event, id) => {
    event.preventDefault();
    Swal.fire({
      title: "ایا از حذف این محصول اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "بله",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`https://mokamelshop-backend-2.onrender.com/product/${id}`, {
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
          location.reload()
        }
      }
    });
  };
  const getProducts = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/product")
    const data = await res.json()
    setProduct(data.products)
  }
  useEffect(() => {
    getProducts()
  },[])
  return (
    <>
      <div className={styles.tb1}>
        <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
          <h3>محصولات</h3>
          <button className="btn btn-secondary">
            <Link href={"/p-admin/products/Addproduct"} className="text-light">
              اضافه محصول
            </Link>
          </button>
        </div>
        <div className={styles.prof}>
          <div className="pe-3">
            <table className={`table table-hover`}>
              <thead>
                <tr>
                  <th scope="col">شناسه</th>
                  <th scope="col">محصول</th>
                  <th scope="col">دسته بندی</th>
                  <th scope="col">قیمت</th>
                  <th scope="col">امتیاز</th>
                  <th scope="col">وزن</th>
                  <th scope="col">توضیحات</th>
                  <th scope="col">ویرایش</th>
                  <th scope="col">حذف</th>
                </tr>
              </thead>
              <tbody>
                {pr.map((item, index) => (
                  <tr key={index + 1}>
                    <th scope="row">{index + 1}</th>
                    <td>{item.title}</td>
                    <td>{item?.category?.title}</td>
                    <td>{item.price.toLocaleString()}تومان</td>
                    <td>{item.score}/5</td>
                    <td>{item.weight}</td>
                    <td>
                      <button
                        className=" btn btn-info"
                        onClick={(event) => showBody(event, item.shortDesc)}
                      >
                        مشاهده
                      </button>
                    </td>
                    <td>
                      <button
                        className=" btn btn-primary"
                        onClick={(event) => changePrice(event, item.id)}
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
                  </tr>
                ))}
              </tbody>
            </table>{" "}
          </div>
        </div>
      </div>
      <div className={styles.tb2}>
        <div className=" pt-3 pe-3 d-flex justify-content-between ps-3">
          <h3>محصولات</h3>
          <button className="btn btn-secondary">
            <Link href={"/p-admin/products/Addproduct"} className="text-light">
              اضافه محصول
            </Link>
          </button>
        </div>
        <div className={styles.prof}>
          <div className="pe-3">
            <table className={`table table-hover`}>
              <thead>
                <tr>
                  {/* <th scope="col">شناسه</th> */}
                  <th scope="col">محصول</th>
                  {/* <th scope="col">دسته بندی</th> */}
                  <th scope="col">قیمت</th>
                  {/* <th scope="col">امتیاز</th> */}
                  {/* <th scope="col">وزن</th> */}
                  {/* <th scope="col">توضیحات</th> */}
                  {/* <th scope="col">ویرایش</th> */}
                  <th scope="col">حذف</th>
                </tr>
              </thead>
              <tbody>
                {pr.map((item, index) => (
                  <tr key={index + 1}>
                    {/* <th scope="row">{index + 1}</th> */}
                    <td>{item.title}</td>
                    {/* <td>{item.category.title}</td> */}
                    <td>{item.price.toLocaleString()}تومان</td>
                    {/* <td>{item.score}/5</td> */}
                    {/* <td>{item.weight}</td> */}
                    {/* <td>
                      <button
                        className=" btn btn-info"
                        onClick={(event) => showBody(event, item.shortDesc)}
                      >
                        مشاهده
                      </button>
                    </td> */}
                    {/* <td>
                      <button
                        className=" btn btn-primary"
                        onClick={(event) => changePrice(event, item._id)}
                      >
                        ویرایش
                      </button>
                    </td> */}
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
            </table>{" "}
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
