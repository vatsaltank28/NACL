import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NACL | Movement. Community. Discovery. Energy.",
  description: "A premium members-only culture club. Curated experiences for movement, creativity, wellness and connection.",
};

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CursorTrail from "@/components/layout/CursorTrail";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-primary text-secondary selection:bg-accent selection:text-primary`}>
        <div className="relative flex min-h-screen flex-col">
          <CursorTrail />
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
