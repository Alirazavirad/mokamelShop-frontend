import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Register from "@/components/tamplates/register/Register";
import { cookies } from "next/headers";
import React from "react";
export const metadata = {
  title : 'ثبت نام'
}

function page() {
  const dark = cookies().get("theme")?.value;

  return (
    <>
      <div className="d-block d-lg-none">
        <Navbar dark={dark =='dark' ? true : false} />
      </div>

      <Register dark={dark == 'dark' ? true : false} />
      <div className="d-block d-lg-none">
        <Footer />
      </div>
    </>
  );
}

export default page;
