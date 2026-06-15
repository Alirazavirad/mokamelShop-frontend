"use client";
import React, { useEffect, useState } from "react";
import Pr from "./Pr";

function LeafPr({ id }) {
  const [product, setProduct] = useState();
  const [products, setProducts] = useState([]);
  const [related, setRelated] = useState([]);
  const getProduct = async () => {
    const res = await fetch(`https://mokamelshop-backend-2.onrender.com/product`);
    const data = await res.json();
    setProducts(data.products);
    const single = data.products.filter((item) => item.id == id);
    setProduct(single);
  };
  useEffect(() => {
    getProduct();
  }, []);
  useEffect(() => {
    if (product != undefined && products != undefined) {
      const rl = products.filter(
        (item) => item.category.id == product[0]?.category?.id
      );

      const rl2 = rl.filter(item => item.id != id)
      setRelated(rl2);
    }
  }, [product, products]);
  
  if (product != undefined)
    return (
      <div>
        <Pr
          Desc={product[0].category.title}
          dark={false}
          idd={product[0].id}
          img={product[0].img}
          price={product[0].price}
          title={product[0].title}
          weight={product[0].weight}
          key={product[0].id + 1}
          Related={related}
        />
      </div>
    );
}

export default LeafPr;
