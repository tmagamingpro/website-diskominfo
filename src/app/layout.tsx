import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal Resmi DISKOMINFOSP | Kabupaten Muara Enim",
  description:
    "Portal resmi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
