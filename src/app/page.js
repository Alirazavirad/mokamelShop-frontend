import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import Banner from "@/components/tamplates/index/Banner/Banner";
import Boxes from "@/components/tamplates/index/Boxes/Boxes";
import New from "@/components/tamplates/index/Newest/New";
import Offer from "@/components/tamplates/index/Offer/Offer";
import Products from "@/components/tamplates/index/Products/Products";
import Reading from "@/components/tamplates/index/Readings/Reading";
import { cookies } from "next/headers";
import React from "react";

export const metadata = {
  title: "خانه",
};
export default async function page() {
  const isDark = cookies().get("theme")?.value;

  return (
    <div style={{overflowX : "hidden"}}>
      <Navbar
        dark={isDark == "dark" ? true : false}
      />
      <Banner />
      <Boxes />
      <Offer
        dark={isDark == "dark" ? true : false}
      />
      <div style={{marginTop : "80px"}}>

      <img src="/img/snapp-slider.webp" className="w-100 p-3 rounded-5" />
      </div>
      <Products
        dark={isDark == "dark" ? true : false}
      />
      <New
        dark={isDark == "dark" ? true : false}
      />
      {/* <Reading
        dark={isDark == "dark" ? true : false}
        article={JSON.parse(JSON.stringify(articles))}
      /> */}
      <Footer  />
    </div>
  );
}
