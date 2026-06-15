import AdminLayout from "@/components/Layouts/AdminLayout";
import Main from '@/components/tamplates/p-admin/articles/Main';
import ArticleModel from "@/Models/ArticleModel";
import React from "react";
import { cookies } from "next/headers";
export const metadata = {
  title : "مجله ها"
}

async function page() {
  const select = "articles";
  const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout dark={dark == "dark" ? true : false} select={select}>
        <Main />
    </AdminLayout>
  );
}

export default page;
