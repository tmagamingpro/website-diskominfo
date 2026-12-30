import type { Metadata } from "next";
import "./globals.css";
import "leaflet/styles.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Portal Resmi DISKOMINFOSP | Kabupaten Muara Enim",
  description:
    "Portal resmi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
