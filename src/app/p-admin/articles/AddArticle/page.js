import AdminLayout from '@/components/Layouts/AdminLayout'
import Add from '@/components/tamplates/p-admin/articles/AddArticle/Add'
import React from 'react'
import { cookies } from "next/headers";
export const metadata = {
  title : "اضافه مجله"
}

function page() {
    const select = 'articles'
    const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout dark={dark == "dark" ? true : false} select={select}>
        <Add dark={dark == "dark" ? true : false}/>
    </AdminLayout>
  )
}

export default page