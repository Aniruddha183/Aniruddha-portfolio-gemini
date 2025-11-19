import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space-grotesk",
  weight: ['500', '700'] 
});

export const metadata: Metadata = {
  title: "Aniruddha Teke | Full Stack Developer",
  description: "A modern, sleek portfolio website for Aniruddha Teke, featuring interactive elements and Framer Motion animations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-dark text-slate-300 antialiased overflow-x-hidden selection:bg-primary selection:text-white`}>
        {children}
      </body>
    </html>
  );
}