import UserLayout from "@/components/Layouts/UserLayout";
import Main from "@/components/tamplates/p-user/main";
import React from "react";
import { cookies } from "next/headers";
export const metadata  = {
  title: 'اطلاعات' 
}

async function page() {
  const select = "change";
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
