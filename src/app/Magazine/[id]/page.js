// import BreadCrumb from "@/components/modules/BreadCrumb/BreadCrumb";
// import Footer from "@/components/modules/Footer/Footer";
// import Navbar from "@/components/modules/Navbar/Navbar";
// import ArticleModel from "@/Models/ArticleModel";
// import authUser from "@/utils/helpers";
// import React from "react";
// import styles from './page.module.css'
// import { cookies } from "next/headers";
// async function page({ params }) {
//   const user = await authUser();
//   const magazine = await ArticleModel.findOne({ _id: params.id });
//   const isDark = cookies().get('theme').value

//   return (
//     <>
//       <Navbar dark={isDark == 'dark' ? true : false} isLogin={user} />
//       <BreadCrumb title={magazine.title} />
//       <div className="container pt-5">
//         <div className={isDark == 'dark' ? `${styles.back}` : `${styles.back2}`}>
//           <div className="text-center mt-4">
//             <img src={magazine.img} className={styles.img} alt="" />
//           </div>
//           <div className="pt-4 pe-5">
//             <h4>{magazine.title}</h4>
//           </div>
//           <div className="ps-3 pe-3 pt-4" style={{lineHeight : "30px"}}>
//             <p dir="rtl">{magazine.Desc}</p>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }

// export default page;
