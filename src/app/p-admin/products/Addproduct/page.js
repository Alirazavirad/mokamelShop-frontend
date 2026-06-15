import AdminLayout from '@/components/Layouts/AdminLayout'
import Add from '@/components/tamplates/p-admin/products/Addproduct/Add'
import React from 'react'
import { cookies } from "next/headers";
export const metadata = {
  title : "اضافه محصول"
}


function page() {
    const select = 'products'
    const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout dark={dark == "dark" ? true : false}  select={select}>
        <Add dark={dark == "dark" ? true : false} />
    </AdminLayout>
  )
}

export default page