import BreadCrumb from '@/components/modules/BreadCrumb/BreadCrumb'
import Footer from '@/components/modules/Footer/Footer'
import Navbar from '@/components/modules/Navbar/Navbar'
import Index from '@/components/tamplates/Ghest/Index'
import { cookies } from 'next/headers'
import React from 'react'
export const metadata  = {
  title: 'خرید قسطی' 
}

export default async function page() {
  const isDark = cookies().get('theme')?.value
  return (
    <>
    <Navbar dark={isDark == 'dark' ? true : false} />
    <BreadCrumb/>
    <Index/>
    <Footer/>
    </>
  )
}
