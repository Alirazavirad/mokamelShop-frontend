import "./globals.css";
import "bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;
import { cookies } from "next/headers";
export const metadata = {
  icons : {
    icon : "/icons8-star-100.png"
  }

}
export default async function RootLayout({ children }) {
  const theme = cookies().get("theme")?.value;
  return (
    <html lang="en">
      <body
      suppressHydrationWarning={true}
        dir="rtl"
      >
        {children}
      </body>
    </html>
  );
}
