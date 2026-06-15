"use client";
import ProductsCard from "@/components/modules/ProductsCard/ProductsCard";
import React, { useEffect, useState } from "react";

function Products({ dark, search }) {
  const [products, setProducts] = useState([]);
  const [products2, setProducts2] = useState([]);
  const getProducts = async () => {
    const res = await fetch(`https://mokamelshop-backend-2.onrender.com/product`);
    const data = await res.json();
    setProducts(data.products);
    setProducts2(data.products);
  };
  useEffect(() => {
    getProducts();
  }, []);
  useEffect(() => {
    if (products2 != undefined) {
      let arr = products2;
      if (search != undefined) {
        console.log("dd");

        console.log({ arr });
        arr = arr.filter((item) => item.title.includes(search));
      }
      setProducts([...arr]);
    }
  }, [search,products2]);

  return (
    <div className="row mt-5" style={{ marginRight: "80px" }}>
      {products.map((item) => (
        <ProductsCard
          key={item.id}
          id={item.id}
          dark={dark}
          img={item.img}
          title={item.title}
          price={item.price}
          score={item.score}
        />
      ))}
    </div>
  );
}

export default Products;
