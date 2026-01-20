import type { Metadata } from "next";
import ThemeProvider from "../components/theme-provider";
import { generalFont, monoFont } from "../helpers/font";
import "./globals.css";

export const metadata: Metadata = {
  title: "Draftline",
  description: "Stories, strategies, and insights for sending better emails.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${generalFont.variable} ${monoFont.variable} font-sans antialiased text-foreground transition-colors`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
