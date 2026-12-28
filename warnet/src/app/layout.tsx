import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Marcellus } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-body" });
const head = Marcellus({ subsets: ["latin"], weight: ["400"], variable: "--f-head" });
const brand = Barlow_Condensed({ subsets: ["latin"], weight: ["700"], variable: "--f-brand" });
export const metadata: Metadata = { title: "S Warnet (Demo)" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${body.variable} ${head.variable} ${brand.variable}`}>
      <body className="font-sans"><Navbar />{children}<Footer /></body>
    </html>
  );
}
