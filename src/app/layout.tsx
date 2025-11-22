import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "@/lib/providers";
import "./globals.css";



const inter = Inter({ subsets: ["latin"] }); // Added this line

export const metadata: Metadata = {
  title: "Axiom Trade - Token Discovery", // Modified title
  description: "Real-time token discovery table", // Modified description
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}> {/* Modified className */}
        <Providers> {/* Added Providers wrapper */}
          {children}
        </Providers>
      </body>
    </html>
  );
}
