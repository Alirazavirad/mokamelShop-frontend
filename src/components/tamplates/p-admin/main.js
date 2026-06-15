"use client"
import React, { useEffect, useState } from "react";
import styles from "./main.module.css";
import Table from "@/components/modules/p-admin/table/Table";
function Main() {
  const [users,setUsers] = useState([])
  const getUsers = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user/all")
    const data = await res.json()
    setUsers(data.users)
  }
  useEffect(() => {
    getUsers()
  },[])
  return (
    <div>
      <div className="pe-3 pt-3">
        <h3>کاربران</h3>
        <div className={styles.prof}>
          <div className="w-100">
            <Table users={JSON.parse(JSON.stringify(users))} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
