import type { Metadata } from "next";
import { Geist, Geist_Mono, Work_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/header/header";
import Footer from "../components/Footer/footer";
import ChatBot from "../components/chatBot/chatBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Danny Rental",
  description: "Your next ride is just a click away.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${workSans.variable} antialiased flex flex-col min-h-screen font-sans`}
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
