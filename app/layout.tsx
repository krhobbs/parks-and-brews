import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "National Parks + Brews",
  description: "Find breweries near National Parks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased min-h-screen bg-linear-to-br from-stone-100 via-stone-200 to-stone-300"
      >
        {children}
      </body>
    </html>
  );
}
