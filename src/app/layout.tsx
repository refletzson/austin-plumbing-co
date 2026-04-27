import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Austin Plumbing Co. | Fast, Reliable Plumbing in Austin, TX",
  description:
    "Austin's most trusted plumber. Available 24/7 for emergencies. Licensed, insured, and guaranteed. Call (512) 555-0187.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
