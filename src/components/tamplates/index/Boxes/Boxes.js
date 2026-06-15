"use client"
import MiniBox from "@/components/modules/miniBox/MiniBox";
import React, { useEffect, useState } from "react";

function Boxes() {
  const [cats,setCats] = useState([])
  const getCats = async () => {
    const res = await fetch("https://mokamelshop-backend-2.onrender.com/category")
    const data = await res.json()
    setCats(data.cats)
  }
  useEffect(() => {
    getCats()
  },[])
  return (
    <>
      <h5 className="pe-4">دسته بندی ها</h5>
      <div className="row pb-4">
        {cats.map((item, index) => (
          <MiniBox
            key={index + 1}
            title={item.title}
            img={item.img}
            id = {item.id}
          />
        ))}
      </div>
    </>
  );
}

export default Boxes;
