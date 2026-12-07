import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NextBlog | Discover Stories",
    template: "%s | NextBlog",
  },
  description:
    "Explore interesting articles, stories, and ideas on NextBlog.",
  keywords: ["blog", "articles", "stories", "Next.js"],
  openGraph: {
    title: "NextBlog",
    description: "Discover interesting stories and articles.",
    type: "website",
  },
  verification: {
    google: "r2kujljBuO9luZASW6FORFR-9ohvjHkhaMF-t1zVD-w",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
