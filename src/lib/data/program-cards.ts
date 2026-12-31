import type { ProgramCardViewModel } from "@/lib/types/program";

export const mockProgramCards: ProgramCardViewModel[] = Array.from(
  { length: 6 },
  (_, index) => ({
    id: `program-${String(index + 1).padStart(2, "0")}`,
    label: `Program ${String(index + 1).padStart(2, "0")}`,
    description: "Belum ada konten.",
  }),
);
