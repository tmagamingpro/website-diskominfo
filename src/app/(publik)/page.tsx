import { DokumentasiSection } from "@/components/home/DokumentasiSection";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { KataPengantar } from "@/components/home/KataPengantar";
import { KontakForm } from "@/components/home/KontakForm";
import { LayananInformasi } from "@/components/home/LayananInformasi";
import { LokasiSection } from "@/components/home/LokasiSection";
import { ProgramGrid } from "@/components/home/ProgramGrid";
import { HomeSectionReveal } from "@/components/home/HomeSectionReveal";

export default function BerandaPage() {
  return (
    <>
      <div className="hero-wrap" id="beranda">
        <HeroCarousel />
      </div>
      <main id="main-content">
        <HomeSectionReveal>
          <KataPengantar />
        </HomeSectionReveal>
        <HomeSectionReveal>
          <ProgramGrid />
        </HomeSectionReveal>
        <HomeSectionReveal>
          <LayananInformasi />
        </HomeSectionReveal>
        <HomeSectionReveal>
          <DokumentasiSection />
        </HomeSectionReveal>
        <HomeSectionReveal>
          <LokasiSection />
        </HomeSectionReveal>
        <HomeSectionReveal>
          <KontakForm />
        </HomeSectionReveal>
      </main>
    </>
  );
}
