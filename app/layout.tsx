import type { Metadata } from "next";
import { Geist, Geist_Mono, Lora, Roboto } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const loraSerif = Lora({
  variable: "--font-lora-serif",
  subsets: ["latin"],
  weight: ["400", "700"], // poids facultatifs selon usage
});

const Robotofont = Roboto({
  variable: "--font-roboto",

  subsets: ["latin"],
  weight: ["400", "700"], // poids facultatifs selon usage
});

export const metadata: Metadata = {
  title: "AsFindcountrylinks",
  description: "Liens pour trouver des cadeaux par pays",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` ${loraSerif.variable} ${Robotofont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
