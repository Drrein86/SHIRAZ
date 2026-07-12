import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHIRAZ",
  description: "Luxury jewelry — I see you. Dare to be you.",
  metadataBase: new URL(getSiteUrl()),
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
