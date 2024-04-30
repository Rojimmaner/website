import { Inter } from "next/font/google";
import "./globals.css";
import Style from "@/css/home.module.css"
import Head from 'next/head';
const inter = Inter({ subsets: ["latin"] });


export const metadata = {
  title: "Rojim Portfolio",
  description: "Developed by Prerna",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-[#021F3F]">
      <body className={inter.className}>
        <Head>
          <link rel='icon' href='logo.ico' />
        </Head>
        <div className=''>
          {children}
        </div>
      </body>
    </html>
  );
}
