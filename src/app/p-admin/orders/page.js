import AdminLayout from "@/components/Layouts/AdminLayout";
import Main from "@/components/tamplates/p-admin/orders/Main";
import { cookies } from "next/headers";

import React from "react";
export const metadata = {
  title : "سفارشات"
}

async function page() {
  const select = "orders";
  const dark = cookies().get("theme")?.value;
  return (
    <AdminLayout dark={dark == "dark" ? true : false} select={select}>
      <Main />
    </AdminLayout>
  );
}

export default page;
