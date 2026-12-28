import { DokumentasiSection } from "@/components/home/DokumentasiSection";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { KataPengantar } from "@/components/home/KataPengantar";
import { KontakForm } from "@/components/home/KontakForm";
import { LayananInformasi } from "@/components/home/LayananInformasi";
import { LokasiSection } from "@/components/home/LokasiSection";
import { ProgramGrid } from "@/components/home/ProgramGrid";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/navbar/Navbar";
import AnimatedContent from "@/components/ui/AnimatedContent";

export default function BerandaPage() {
  return (
    <>
      <div className="hero-wrap" id="beranda">
        <Navbar />
        <HeroCarousel />
      </div>
      <main id="main-content">
        <AnimatedContent
          className="contents"
          distance={28}
          duration={0.75}
          threshold={0.15}
        >
          <KataPengantar />
        </AnimatedContent>
        <AnimatedContent
          className="contents"
          distance={28}
          duration={0.75}
          threshold={0.15}
        >
          <ProgramGrid />
        </AnimatedContent>
        <AnimatedContent
          className="contents"
          distance={28}
          duration={0.75}
          threshold={0.15}
        >
          <LayananInformasi />
        </AnimatedContent>
        <AnimatedContent
          className="contents"
          distance={28}
          duration={0.75}
          threshold={0.15}
        >
          <DokumentasiSection />
        </AnimatedContent>
        <AnimatedContent
          className="contents"
          distance={28}
          duration={0.75}
          threshold={0.15}
        >
          <LokasiSection />
        </AnimatedContent>
        <AnimatedContent
          className="contents"
          distance={28}
          duration={0.75}
          threshold={0.15}
        >
          <KontakForm />
        </AnimatedContent>
      </main>
      <Footer />
    </>
  );
}
