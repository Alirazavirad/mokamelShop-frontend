import AdminLayout from "@/components/Layouts/AdminLayout";
import Main from "@/components/tamplates/p-admin/offs/Main";
import OffsModel from "@/Models/offsModel";
import React from "react";
import { cookies } from "next/headers";
export const metadata = {
  title : "تخفیفات"
}

async function page() {
  const select = 'offs'
  const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout select={select} dark={dark == "dark" ? true : false}>
      <Main  />
    </AdminLayout>
  );
}

export default page;
