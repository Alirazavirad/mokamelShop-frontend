import BreadCrumb from "@/components/modules/BreadCrumb/BreadCrumb";
import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Cart from "@/components/tamplates/cart/Cart";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";
export const metadata  = {
  title: 'سبد خرید' 
}

async function page() {
  const isDark = cookies().get('theme')?.value

  return (
    <>
      <Navbar dark={isDark == 'dark' ? true : false} />
      <BreadCrumb title={"سبد خرید"} />
      <Cart />
      <Footer />
    </>
  );
}

export default page;
