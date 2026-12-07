import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';
import SmoothScroll from "@/components/effects/SmoothScroll";
import { gilroy, mortend, rockyBilly, feelingPassionate } from "@/fonts";

const geistSans = Geist({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio - Himanshu Dahiya",
  description: "My portifolio which shows the capabilities in UI/UX and Web development and Skills I have learned so far....",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${gilroy.variable} ${mortend.variable} ${rockyBilly.variable} ${feelingPassionate.variable} antialiased`}
    >
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
