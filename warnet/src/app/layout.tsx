import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-body" });
const head = Barlow_Condensed({ subsets: ["latin"], weight: ["700"], variable: "--f-head" });
export const metadata: Metadata = { title: "S Warnet (Demo)" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${body.variable} ${head.variable}`}>
      <body className="font-sans"><Navbar />{children}<Footer /></body>
    </html>
  );
}
