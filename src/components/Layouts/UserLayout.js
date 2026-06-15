"use client"
import React, { useEffect, useState } from "react";
import Sidebar from "../modules/sidebar/Sidebar";
import Topbar from "../modules/topbar/Topbar";
import styles from "./userlayout.module.css";
import Cookies from "js-cookie";
function UserLayout({ children, select, dark }) {
  const [user, setUser] = useState({});
  const token = Cookies.get("token");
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
  
  return (
    <div>
      <div className="d-flex">
        <Sidebar select={select} />
        <div className={styles.ptb}>
          <Topbar dark={dark} user={user} />
          {children}
        </div>
      </div>
    </div>
  );
}

export default UserLayout;
