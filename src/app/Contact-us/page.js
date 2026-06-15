import BreadCrumb from "@/components/modules/BreadCrumb/BreadCrumb";
import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Contact from "@/components/tamplates/Contact-us/Contact";
import { cookies } from "next/headers";
import React from "react";
export const metadata  = {
  title: 'تماس با ما' 
}

async function page() {
  const isDark = cookies().get('theme')?.value
  return (
    <>
      <Navbar dark={isDark == 'dark' ? true : false}  />
      <BreadCrumb title={"تماس با ما"} />
      <Contact />
      <Footer />
    </>
  );
}

export default page;
