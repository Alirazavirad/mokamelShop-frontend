import UserLayout from "@/components/Layouts/UserLayout";
import Main from "@/components/tamplates/p-user/main";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";
export const metadata  = {
  title: 'پروفایل' 
}

async function page() {
  const select = "info";
  const dark = cookies().get("theme")?.value;
  return (
    <UserLayout
      dark={dark == "dark" ? true : false}
      select={select}
    >
      <Main
        dark={dark == "dark" ? true : false}
        select={select}
      />
    </UserLayout>
  );
}

export default page;
