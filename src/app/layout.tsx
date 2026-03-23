import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "./components/layout/LayoutWrapper";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdullah Nazir Awan - ASE",
  description:
    "UET Lahore Graduate | Full Stack & AI Developer | Passionate about crafting innovative solutions and pushing the boundaries of technology.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={bricolageGrotesque.className}>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}