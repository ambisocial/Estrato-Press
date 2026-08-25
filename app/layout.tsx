import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Estrato-Press",
  description: "A modern, layered publishing platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
