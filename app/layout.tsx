import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Teo's Experiment",
  description: "Three businesses. $2,000. Built in public. You shape the decisions.",
  openGraph: {
    title: "Teo's Experiment",
    description: "Three businesses. $2,000. Built in public. You shape the decisions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teo's Experiment",
    description: "Three businesses. $2,000. Built in public. You shape the decisions.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
