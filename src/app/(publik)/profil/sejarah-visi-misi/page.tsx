import type { Metadata } from "next";
import AnimatedContent from "@/components/ui/AnimatedContent";
import { HistorySection } from "@/components/profile/HistorySection";
import { VisionMissionSection } from "@/components/profile/VisionMissionSection";

export const metadata: Metadata = {
  title: "Sejarah, Visi & Misi | Portal Resmi DISKOMINFOSP",
  description:
    "Sejarah, visi, dan misi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim.",
};

export default function ProfileHistoryVisionMissionPage() {
  return (
    <main className="profile-history-page" id="main-content">
      <AnimatedContent className="contents" distance={28} duration={0.75}>
        <div className="profile-history-inner">
          <div className="profile-rule" />
          <HistorySection />
          <VisionMissionSection />
        </div>
      </AnimatedContent>
    </main>
  );
}
