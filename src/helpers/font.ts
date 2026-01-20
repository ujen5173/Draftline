import { Amita, Geist, Geist_Mono } from "next/font/google";

export const generalFont = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const logoFont = Amita({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-amita-logo",
});
