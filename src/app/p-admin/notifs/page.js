import AdminLayout from '@/components/Layouts/AdminLayout'
import Main from '@/components/tamplates/p-admin/Notifs/Main'
import React from 'react'
import { cookies } from "next/headers";
export const metadata = {
  title : "اعلانات"
}

async function page() {
    const select = 'notifs'
    const dark = cookies().get("theme")?.value;

  return (
    <AdminLayout select={select} dark={dark == "dark" ? true : false}>
        <Main />
    </AdminLayout>
  )
}

export default page