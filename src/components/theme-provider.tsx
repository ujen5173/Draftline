"use client";

import HolyLoader from "holy-loader";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const ThemeProvider = ({ children }: Props) => {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <HolyLoader color="#6366f1" height="3px" speed={250} />
      {children}
    </NextThemesProvider>
  );
};

export default ThemeProvider;
