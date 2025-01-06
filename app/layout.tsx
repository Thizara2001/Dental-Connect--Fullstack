import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import React from "react";
import Header from "@/app/ui/header";
import Footer from "@/app/ui/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Dental Connect",
  description: "Dental care management system",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`flex flex-col w-lvw h-lvh overflow-clip ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="absolute top-0 left-0 box-content flex flex-col justify-center items-center h-full w-full -z-10 bg-teeth-pattern animate-pulse">
          {/* Background svg of a teeth pattern */}
        </div>
        <Header />
        <div
          className={
            "flex-1 overflow-y-auto px-4 sm:px-12 lg:px-60 scroll-smooth"
          }
        >
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
