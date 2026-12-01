import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Malnad Brigade | Our Land. Our People. Our Future.",
  description:
    "A proposed people's initiative for inclusive development, community welfare, livelihoods and the natural heritage of Karnataka's Western Ghats region."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}