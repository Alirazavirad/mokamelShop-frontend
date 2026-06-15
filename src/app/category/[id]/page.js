import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Products from "@/components/tamplates/index/Products/Products";
import { cookies } from "next/headers";
import React from "react";
async function page({ params }) {
  const dark = cookies().get("theme")?.value;
  return (
    <div>
      <Navbar dark={dark == 'dark' ? true : false} />
      <div>
        <Products
        id={params.id}
          dark={dark == "dark" ? true : false}
        />
      </div>
      <Footer />
    </div>
  );
}

export default page;
