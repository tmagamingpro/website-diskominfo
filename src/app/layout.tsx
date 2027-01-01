import type { Metadata } from "next";
import "./globals.css";
import "leaflet/styles.css";
import { Afacad, Geist, Special_Gothic_Expanded_One } from "next/font/google";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/layout/Footer";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});
const afacad = Afacad({
  subsets: ["latin"],
  variable: "--font-afacad",
  weight: "variable",
});
const specialGothic = Special_Gothic_Expanded_One({
  subsets: ["latin"],
  variable: "--font-special-gothic",
  weight: "400",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Portal Resmi DISKOMINFOSP | Kabupaten Muara Enim",
  description:
    "Portal resmi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={cn(
        "font-sans",
        geist.variable,
        afacad.variable,
        specialGothic.variable,
      )}
    >
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
