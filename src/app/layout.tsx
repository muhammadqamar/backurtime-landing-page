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
  title: "Backurtime | Earn Rewards by Testing Apps & Sharing Subscriptions",
  description:
    "At Backurtime, your time is more valuable than your money. Test apps, share subscriptions, compete, and earn real rewards today!",
  keywords: [
    "Backurtime",
    "earn rewards online",
    "app testing jobs",
    "share subscriptions",
    "get paid to test apps",
    "passive income apps",
    "subscription sharing platform",
    "earn real money online",
    "back your time",
    "user testing rewards",
    "digital rewards platform",
    "competitive earning",
  ].join(", "),
  openGraph: {
    title: "Backurtime | Your Time is Valuable",
    description:
      "Test apps, share subscriptions, compete, and earn real rewards! Join the Backurtime community and start earning today.",
    url: "https://backurtime-landing-page.vercel.app/",
    siteName: "Backurtime",
    images: [
      {
        url: "/logo/og-image-2.png",
        width: 1200,
        height: 630,
        alt: "Backurtime - Earn rewards by testing apps",
      },
    ],
    locale: "en_US",
    type: "website",
  },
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
