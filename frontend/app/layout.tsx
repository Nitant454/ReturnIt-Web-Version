import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = DM_Serif_Display({
  subsets: ["latin"], weight: "400", style: "italic", variable: "--font-dm-serif",
});

export const metadata: Metadata = { title: "ReturnIt" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-(family-name:--font-dm-sans)">{children}</body>
    </html>
  );
}