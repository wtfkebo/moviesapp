import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/shared/NavBar";
import Footer from "@/components/shared/Footer";
import MovieModal from "@/components/shared/MovieModal";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chillflix - Watch TV Shows Online, Watch Movies Online",
  description: "Netflix-inspired streaming platform built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.className, "bg-background text-foreground antialiased overflow-x-hidden")}>
        <NavBar />
        <MovieModal />
        {children}
        <Footer />
      </body>
    </html>
  );
}
