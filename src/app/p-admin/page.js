import AdminLayout from "@/components/Layouts/AdminLayout";
import Main from "@/components/tamplates/p-admin/main";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";
export const metadata = {
  title : "پنل ادمین"
}
async function page() {
  const select = "users";
  const dark = cookies().get("theme")?.value;
  return (
    <AdminLayout dark={dark == "dark" ? true : false} select={select}>
      <Main  />
    </AdminLayout>
  );
}

export default page;
