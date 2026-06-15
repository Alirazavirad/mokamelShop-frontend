import BreadCrumb from '@/components/modules/BreadCrumb/BreadCrumb'
import Footer from '@/components/modules/Footer/Footer'
import Navbar from '@/components/modules/Navbar/Navbar'
import Order from '@/components/tamplates/Order/Order'
import { cookies } from 'next/headers'
import React from 'react'
export const metadata  = {
  title: 'پیگیری سفارشات' 
}

export default async function page() {
  return (
    <>
        <Navbar dark={ false} /> 
        <BreadCrumb title={"پیگیری سفارش"}/>
        <Order/>
        <Footer/>
    </>
  )
}
