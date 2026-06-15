"use client";
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faShoppingBasket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import OffCart from "@/components/modules/offCart/OffCart";
import WishCard from "@/components/modules/wishcard/WishCard";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
function Main({ select, dark }) {
  const [user, setUser] = useState({});
  const router = useRouter();
  const [orders, setOrder] = useState([]);
  const [selected, setSelect] = useState(select);
  const dt = new Date(user?.createdAt).toLocaleDateString("fa-IR");
  const [name, setName] = useState(user?.name);
  const [email, setEmail] = useState(user?.email);
  const [username, setUsername] = useState(user?.username);
  const [phone, setPhone] = useState(user?.phone);
  const [img, setImg] = useState(user?.img);
  const token = Cookies.get("token");

  const EditData = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("username", username);
    formData.append("img", img);
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();
    console.log(data);

    if (res.status == 200) {
      Swal.fire({
        title: "با موفقیت اطلاعات اپدیت شد",
        icon: "success",
        showConfirmButton: false,
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        position: "top-right",
      });
      await Cookies.remove("token");
      router.push("/login");
    } else {
      Swal.fire({
        title: "لطفا همه فیلد ها را پر کنید",
        icon: "error",
        showConfirmButton: false,
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        position: "top-right",
      });
    }
  };
  const getUser = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    setUser(data.user);
  };
  useEffect(() => {
    getUser();
  }, []);

  const getorders = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/order", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    console.log(data);
    
    setOrder([data.order]);
  };
  useEffect(() => {
    if (selected == "orders") {
      getorders();
    }
  }, [selected]);
  console.log(orders);
  
  return (
    <div className={`${styles.allback} mt-4 me-4`}>
      <div className={`${styles.back} d-flex gap-lg-2`}>
        <button
          className={
            selected == "info"
              ? `btn btn-success ${styles.smbtn}`
              : `btn bg-transparent ${styles.smbtn} `
          }
          value={"info"}
          style={{ padding: "5px" }}
          onClick={() => setSelect("info")}
        >
          <Link href={"/my-account"}> اطلاعات کاربر</Link>
        </button>
        <button
          className={
            selected == "change"
              ? `btn btn-success ${styles.smbtn}`
              : `btn bg-transparent ${styles.smbtn} `
          }
          value={"change"}
          style={{ padding: "5px" }}
          onClick={() => setSelect("change")}
        >
          <Link href={"/my-account/edit"}> ویرایش مشخصات</Link>
        </button>
        <button
          className={
            selected == "orders"
              ? `btn btn-success ${styles.smbtn}`
              : `btn bg-transparent ${styles.smbtn} `
          }
          value={"orders"}
          style={{ padding: "8px" }}
          onClick={() => setSelect("orders")}
        >
          <Link href={"/my-account/orders"}> سفارشات</Link>
        </button>
      </div>
      {selected == "info" && (
        <div className="mt-5 ps-4">
          <div className={dark ? `${styles.prof} bg-light` : `${styles.prof}`}>
            <div className="d-flex gap-3 pe-4 pt-3">
              <FontAwesomeIcon
                icon={faUser}
                className={dark ? "text-dark" : ""}
              />
              <p className={dark ? "text-dark" : ""}>پروفایل</p>
            </div>
            <div className={` mt-3 pb-4`}>
              <div className={styles.main1}>
                <div className={styles.dt1}>
                  <div className={styles.details1}>
                    <p className={dark ? "text-dark" : ""}>
                      نام و نام خانوادگی
                    </p>
                    <p className={dark ? "text-dark" : ""}>{user.name}</p>
                  </div>
                  <div className={styles.details} style={{ gap: "130px" }}>
                    <p className={dark ? "text-dark" : ""}>نام کاربری</p>
                    <p className={dark ? "text-dark" : ""}>{user.username}</p>
                  </div>
                  <div className={styles.details} style={{ gap: "100px" }}>
                    <p className={dark ? "text-dark" : ""}>تاریخ عضویت</p>
                    <p className={dark ? "text-dark" : ""}>{dt}</p>
                  </div>
                </div>
                <div className={styles.img12}>
                  <img
                    src={user.img ? user.img : "/comment/head.png"}
                    className={styles.img}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {selected == "change" && (
        <div className="mt-5 ps-4">
          <div className={dark ? `${styles.prof} bg-light` : `${styles.prof}`}>
            <div className="d-flex gap-3 pe-4 pt-3">
              <FontAwesomeIcon
                icon={faUser}
                className={dark ? "text-dark" : ""}
              />
              <p className={dark ? "text-dark" : ""}>پروفایل</p>
            </div>
            <div className="mt-3 pb-4">
              <div className="">
                <div className="pe-lg-5 pe-3 w-100">
                  <div className={styles.change}>
                    <p className={dark ? "text-dark" : ""}>
                      نام و نام خانوادگی
                    </p>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className={styles.change1} style={{ gap: "300px" }}>
                    <p className={dark ? "text-dark" : ""}>نام کاربری</p>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                  <div className={styles.change1} style={{ gap: "279px" }}>
                    <p className={dark ? "text-dark" : ""}>شماره موبایل</p>
                    <input
                      type="Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className={styles.change1} style={{ gap: "328px" }}>
                    <p className={dark ? "text-dark" : ""}>ایمیل</p>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className={styles.change1} style={{ gap: "328px" }}>
                    <p className={dark ? "text-dark" : ""}>تصویر</p>
                    <div className={styles.file}>
                      <input
                        type="file"
                        className="text-dark"
                        onChange={(e) => setImg(e.target.files[0])}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <hr />
              <div className=" text-center">
                <button
                  className="btn btn-success text-light"
                  onClick={EditData}
                >
                  تغییر اطلاعات
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {selected == "orders" && (
        <div className="mt-5 ps-4">
          <div
            className={dark ? `${styles.prof2} bg-light` : `${styles.prof2}`}
          >
            <div className="d-flex gap-3 pe-4 pt-3">
              <FontAwesomeIcon
                icon={faShoppingBasket}
                className={dark ? "text-dark mt-1" : "mt-1"}
              />
              <p className={dark ? "text-dark" : ""}>سفارشات</p>
            </div>
            <div className="mt-3 pb-4">
              {orders?.length > 0 ? (
                <>
                  <table class={`${styles.backT} table table-hover`}>
                    <thead>
                      <tr>
                        <th scope="col">شناسه</th>
                        <th scope="col">محصول</th>
                        <th scope="col">تعداد</th>
                        <th scope="col">قیمت</th>
                        <th scope="col">وضعیت</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders?.map((item) =>
                          <tr>
                            <th scope="row">1</th>
                            {item.products.map(item => (
                              <>
                            <td>{item?.product?.title}</td>
                            <td>{item?.count}</td>
                            <td>
                              {(item.count * item.product.price).toLocaleString()}{" "}
                              تومان{" "}
                            </td>
                              </>
                            ))}
                            <td>در حال ارسال</td>
                          </tr>
                        
                      )}
                    </tbody>
                  </table>{" "}
                  <table class={`${styles.backT2} table table-hover`}>
                    <thead>
                      <tr>
                        <th scope="col">شناسه</th>
                        <th scope="col">محصول</th>
                        <th scope="col">مشخصات</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>@mdo</td>
                        <td>@mdo</td>
                        <td>@mdo</td>
                      </tr>
                      <tr>
                        <th scope="row">2</th>
                        <td>Jacob</td>
                        <td>@fat</td>
                      </tr>
                      <tr>
                        <th scope="row">3</th>
                        <td>Larry the Bird</td>
                        <td>@twitter</td>
                      </tr>
                    </tbody>
                  </table>{" "}
                </>
              ) : (
                <p className="alert alert-danger">سفارشی موجود نمیباشد</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Main;
