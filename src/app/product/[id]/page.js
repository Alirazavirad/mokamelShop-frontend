import Footer from "@/components/modules/Footer/Footer";
import Navbar from "@/components/modules/Navbar/Navbar";
import LeafPr from "@/components/tamplates/product/LeafPr";
import Pr from "@/components/tamplates/product/Pr";
import React from "react";

export default async function page({ params }) {
  
  
  return (
    <>
      <Navbar dark={ false}  />
      <div>
        <LeafPr id={params.id}/>
      </div>
      <Footer />
    </>
  );
}
