// import BreadCrumb from "@/components/modules/BreadCrumb/BreadCrumb";
// import Footer from "@/components/modules/Footer/Footer";
// import Navbar from "@/components/modules/Navbar/Navbar";
// import Magazine from "@/components/tamplates/Magazine/Magazine";
// import ArticleModel from "@/Models/ArticleModel";
// // import authUser from "@/utils/helpers";
// import { cookies } from "next/headers";
// import React from "react";
// export const metadata = {
//   title: "مجله مکمل شاپ",
// };

// export default async function page() {
//   // const user = await authUser();
//   const isDark = cookies().get("theme").value;
//   const articles = await ArticleModel.find({});
//   return (
//     <>
//       <Navbar dark={isDark == 'dark' ? true : false} isLogin={false} />
//       <BreadCrumb title={"مجله مکمل شاپ"} />
//       <Magazine
//         articles={JSON.parse(JSON.stringify(articles))}
//         dark={isDark == "dark" ? true : false}
//       />
//       <Footer />
//     </>
//   );
// }
