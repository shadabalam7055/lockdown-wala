import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import GrainBackground from "@/components/GrainBackground";
import CustomCursor from "@/components/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lockdown वाला | Culinary Art & Fine Dining Experience",
  description:
    "Experience luxury fine dining at Lockdown वाला. Indulge in an exquisite culinary journey of taste, precision, fire, and imagination.",
  keywords: ["Lockdown वाला", "Fine Dining", "Luxury Restaurant", "Michelin Star", "Exclusive Gastronomy"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-primary-bg text-soft-white flex flex-col font-sans relative">
        <SmoothScroll>
          <GrainBackground />
          <CustomCursor />
          <div className="mouse-glow-bg" />
          <div className="relative z-10 flex flex-col min-h-screen">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
