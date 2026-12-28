import { DokumentasiSection } from "@/components/home/DokumentasiSection";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { KataPengantar } from "@/components/home/KataPengantar";
import { KontakForm } from "@/components/home/KontakForm";
import { LayananInformasi } from "@/components/home/LayananInformasi";
import { LokasiSection } from "@/components/home/LokasiSection";
import { ProgramGrid } from "@/components/home/ProgramGrid";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/navbar/Navbar";

export default function BerandaPage() {
  return (
    <>
      <div className="hero-wrap" id="beranda">
        <Navbar />
        <HeroCarousel />
      </div>
      <main id="main-content">
        <KataPengantar />
        <ProgramGrid />
        <LayananInformasi />
        <DokumentasiSection />
        <LokasiSection />
        <KontakForm />
      </main>
      <Footer />
    </>
  );
}
