import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "../styles/globals.css";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";

const cinzelFont = Cinzel({
  variable: "--font-cinzel",
});

const interFont = Inter({
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Backurtime",
  description:
    "At Backurtime, your time is more valuable than your money. Test apps, share subscriptions, compete, and earn real rewards!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzelFont.variable} ${interFont.variable} antialiased bg-primitives-black!`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
