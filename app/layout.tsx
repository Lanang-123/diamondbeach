import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";

import { Navbar } from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ticketing System | Akses Cepat & Mudah",
  description: "Platform pemesanan tiket online resmi dengan konfirmasi instan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900`}>
        
        {/* Navbar Global */}
        <Navbar />

        <main className="grow">
          {children}
        </main>

        {/* Footer Global */}
        <Footer />

      </body>
    </html>
  );
}