import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DK | Portfolio",
    template: "%s | DK Portfolio",
  },
  description: "Architecture & Development Portfolio by Dong Hyeon Kim",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 w-[calc(100%-var(--sidebar-width))] ml-[var(--sidebar-width)] max-md:w-full max-md:ml-0">
          {children}
        </main>
      </body>
    </html>
  );
}
