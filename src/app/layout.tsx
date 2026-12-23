import type { Metadata } from "next";
import { Fragment_Mono, Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const ui = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
});
const data = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-fragment-mono",
});

export const metadata: Metadata = {
  title: "Matt Wyskiel",
  description: "Personal website",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`skin-site ${ui.variable} ${data.variable}`}
      suppressHydrationWarning
    >
      <body className="wk antialiased">{children}</body>
    </html>
  );
}
