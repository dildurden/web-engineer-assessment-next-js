import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./main.scss"
import { Navbar } from "@/components";


const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["latin"]
});
export const metadata: Metadata = {
  title: "Web Engineer Assessment - Dilip Shankar",
  description: "Web Engineer Assessment for AEON by Dilip Shankar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Navbar />
        <div className="layout">
        {children}
        </div>
      </body>
    </html>
  );
}
