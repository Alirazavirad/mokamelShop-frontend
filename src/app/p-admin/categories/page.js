import AdminLayout from '@/components/Layouts/AdminLayout'
import Main from '@/components/tamplates/p-admin/category/main'
import React from 'react'
import { cookies } from "next/headers";
export const metadata = {
  title : "دسته بندی ها"
}

async function page() {
  const select = 'cats'
  const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout dark={dark == "dark" ? true : false} select={select}>
        <Main/>
    </AdminLayout>
  )
}

export default page