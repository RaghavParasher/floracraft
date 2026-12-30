import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FloraCraft — Companion Garden Studio & Organic Plant Doctor",
  description:
    "Design harmonious companion-planted garden beds with live botanical synergy scoring, pollinator metrics, and organic leaf diagnostics."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f5f2ea] font-sans text-[#133426] antialiased">
        {children}
      </body>
    </html>
  );
}
