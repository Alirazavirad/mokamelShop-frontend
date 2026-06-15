"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
function Add({ dark }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [cats, setCats] = useState([]);
  const [CatId, setCatId] = useState("-1");
  const [weight, setWeight] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [score, setScore] = useState(1);
  const [price, setPrice] = useState(0);
  const [img, setImg] = useState("");
  const [longDesc, setLognDesc] = useState("");

  const Send = async (event) => {
    event.preventDefault();
    const formdata = new FormData();
    formdata.append("title", title);
    formdata.append("category", CatId);
    formdata.append("price", price);
    formdata.append("weight", weight);
    formdata.append("score", score);
    formdata.append("img", img);
    formdata.append("longDesc", longDesc);
    formdata.append("shortDesc", shortDesc);
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/product", {
      method: "POST",
      body: formdata,
    });
    if (res.ok) {
      Swal.fire({
        title: "با موفقیت  محصول اضافه شد",
        icon: "success",
        showConfirmButton: false,
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        position: "top-right",
      });
      router.replace("/p-admin/products");
      router.refresh();
    } else {
      Swal.fire({
        title: "خطا",
        icon: "error",
      });
      router.replace("/p-admin/products");
      router.refresh();
    }
  };
  useEffect(() => {
    const GetCat = async () => {
      const res = await fetch("https://mokamelshop-backend-2.onrender.com/category");
      const data = await res.json();
      
      setCats(data.cats);
    };
    GetCat();
  }, [cats]);
  return (
    <div>
      <div className="pt-4 pe-3">
        <h3>اضافه محصول</h3>
        <form
          action=""
          className={dark ? `${styles.prof} bg-light` : `${styles.prof}`}
        >
          <div className="row pe-lg-5 pt-3">
            <div
              className={`${styles.inps} col-6 d-flex align-items-center gap-3 mb-4`}
            >
              <label className={dark ? "text-dark" : ""}>عنوان</label>
              <input
                type="text"
                className={styles.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 mb-4 d-flex align-items-center `}
              style={{ gap: "44px" }}
            >
              <label className={dark ? "text-dark" : ""}>دسته بندی</label>
              <select
                onChange={(e) => setCatId(e.target.value)}
                className={styles.input}
              >
                <option value="-1">لطفا انتخاب کنید</option>
                {cats.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "29px" }}
            >
              <label className={dark ? "text-dark" : ""}>وزن</label>
              <input
                type="text"
                className={styles.input}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "18px" }}
            >
              <label className={dark ? "text-dark" : ""}>توضیحات کوتاه</label>
              <input
                type="text"
                className={styles.input}
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
              />
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "19px" }}
            >
              <label className={dark ? "text-dark" : ""}>امتیاز</label>
              <select
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className={styles.input}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>
            <div
              className={`${styles.inps} col-6 d-flex align-items-center mb-4`}
              style={{ gap: "77px" }}
            >
              <label className={dark ? "text-dark" : ""}>قیمت</label>
              <input
                type="text"
                className={styles.input}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className={`${styles.inps} col-6 d-flex align-items-center gap-4 mb-4`}>
              <label className={dark ? "text-dark" : ""}>عکس</label>
              <input
                type="file"
                className={styles.input}
                onChange={(e) => setImg(e.target.files[0])}
              />
            </div>
            <div className={`${styles.inps} col-6 d-flex align-items-center gap-4 mb-4`}>
              <label className={dark ? "text-dark" : ""}>توضیحات کلی</label>
              <textarea
                type="text"
                className={styles.input}
                value={longDesc}
                onChange={(e) => setLognDesc(e.target.value)}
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
