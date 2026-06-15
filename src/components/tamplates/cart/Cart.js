"use client";
import React, { useEffect, useState } from "react";
import Main from "./main";
import Cookies from "js-cookie";

function Cart() {
  const [products, setProducts] = useState([]);
  const token = Cookies.get("token");
  const getusers = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/user/cart", {
      method: "GET",
      headers: {
        Authorization: `Beraer ${token}`,
      },
    });
    const data = await res.json();
    setProducts(data.cart);
  };
  useEffect(() => {
    getusers();
  }, []);
  return (
    <div>
      <Main products={products} />
    </div>
  );
}

export default Cart;
