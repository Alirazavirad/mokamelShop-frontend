import AdminLayout from '@/components/Layouts/AdminLayout'
import Add from '@/components/tamplates/p-admin/category/AddCat/Add'
import React from 'react'
import { cookies } from "next/headers";
export const metadata = {
  title : "اضافه دسته بندی"
}

function page() {
    const select = 'cats'
    const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout dark={dark == "dark" ? true : false} select={select}>
        <Add dark={dark == "dark" ? true : false}/>
    </AdminLayout>
  )
}

export default page