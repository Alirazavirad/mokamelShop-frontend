import Footer from '@/components/modules/Footer/Footer';
import Navbar from '@/components/modules/Navbar/Navbar';
import Products from '@/components/tamplates/product/products';
import { cookies } from 'next/headers';
import React from 'react'
export const metadata = {
  title : "سرچ"
}
async function page({params}) {
  const dd = decodeURIComponent(params.name)
  const dark = cookies().get('theme')?.value
  return (
    <>
     <Navbar dark={dark == 'dark' ? true : false} /> 

       <Products dark={dark == 'dark' ? true : false} search={dd}/>
     <Footer/>
    </>
  )
}

export default page