import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "DealBot63 · React демо",
  description: "Демо что такое React + Next.js на примере дашборда товаров",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
