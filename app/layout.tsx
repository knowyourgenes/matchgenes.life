import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "matchgenes.life · the everyday biology of two people",
    template: "%s · matchgenes.life",
  },
  description:
    "A light, friendly look at why you and your partner are wired so differently - the sleep schedules, the coffee, the spice tolerance, the way the same week hits you both in opposite ways. Real biology behind the small things you tease each other about.",
  keywords: [
    "why is my partner a night owl",
    "why does coffee not affect my husband",
    "why is one of us always cold",
    "why can my partner eat spicy food and I can't",
    "couple lifestyle differences biology",
    "chronotype couples",
  ],
  metadataBase: new URL("https://matchgenes.life"),
  openGraph: {
    title: "matchgenes.life · the everyday biology of two people",
    description:
      "You're a morning person. They're not. Now you know why. Real biology behind the small things couples tease each other about.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
