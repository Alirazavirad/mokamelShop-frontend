import BreadCrumb from "@/components/modules/BreadCrumb/BreadCrumb";
import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Products from "@/components/tamplates/product/products";
import { cookies } from "next/headers";
import React from "react";

async function page() {
  const isDark = cookies().get("theme")?.value;
  return (
    <>
      <Navbar dark={isDark == 'dark' ? true : false}  />
      <BreadCrumb title={"محصولات"} />
      <Products
        dark={isDark == "dark" ? true : false}
      />
      <Footer />
    </>
  );
}

export default page;
