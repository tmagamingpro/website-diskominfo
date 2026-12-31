import { DokumentasiSection } from "@/components/home/DokumentasiSection";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { KataPengantar } from "@/components/home/KataPengantar";
import { KontakForm } from "@/components/home/KontakForm";
import { LayananInformasi } from "@/components/home/LayananInformasi";
import { LokasiSection } from "@/components/home/LokasiSection";
import { ProgramGrid } from "@/components/home/ProgramGrid";
import { HomeSectionReveal } from "@/components/home/HomeSectionReveal";
import { getLatestArticles } from "@/lib/repositories/article-repository";

export default async function BerandaPage() {
  const latestArticles = await getLatestArticles(4);

  return (
    <>
      <HomeSectionReveal>
        <div className="hero-wrap" id="beranda">
          <HeroCarousel items={latestArticles} />
        </div>
      </HomeSectionReveal>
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
          <DokumentasiSection article={latestArticles[0]} />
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
