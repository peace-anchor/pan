import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Import the Provider you created
import { NewsProvider } from "@/context/NewsContext";
import { AuthProvider } from "@/context/AuthContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Peace Anchor Network (PAN)",
  description: "Peace Anchor Network Org - Peacebuilding and Humanitarian Access",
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
      <body className="min-h-full flex flex-col">
        {/* Wrapping children here ensures that every page (news, admin, home) 
          and every component (Header, News, Footer) can access the News state.
        */}
        <AuthProvider>
        <NewsProvider>
          {children}
        </NewsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}