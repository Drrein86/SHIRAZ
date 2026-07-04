import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHIRAZ",
  description: "Luxury jewelry — I see you. Dare to be you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" suppressHydrationWarning>
      <body className={`${fontVariables} antialiased`}>{children}</body>
    </html>
  );
}
