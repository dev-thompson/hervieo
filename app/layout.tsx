
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import { ThemeProvider } from "../components/theme-provider";

export const metadata: Metadata = {
  title: "Hervieo — Your AI Social Media Assistant",
  description:
    "Create once, let AI adapt your content for every social platform, and schedule or publish everything from one place.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
