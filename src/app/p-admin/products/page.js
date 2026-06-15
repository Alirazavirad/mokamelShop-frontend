import AdminLayout from '@/components/Layouts/AdminLayout'
import Main from '@/components/tamplates/p-admin/products/main'
import React from 'react'
import { cookies } from "next/headers";
export const metadata = {
  title : "محصولات"
}

async function page() {
  const select = 'products'
  const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout select={select} dark={dark == "dark" ? true : false} >
        <Main />
    </AdminLayout>
  )
}

export default page