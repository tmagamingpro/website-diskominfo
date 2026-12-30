import LatticeLoader from "@/components/LatticeLoader";

export function SiteLoading() {
  return (
    <div className="loading-card">
      <LatticeLoader
        status="working"
        label="Memuat halaman"
        doneLabel="Selesai dalam"
        errorLabel="Gagal setelah"
        pattern="orbit"
        grid={3}
        shape="round"
        doneColor="#22c55e"
        errorColor="#ef4444"
        cellSize={6}
        gap={2}
        fontSize={14}
        step={90}
        idleOpacity={0.15}
        glow={false}
        glowColor=""
        showTimer
        color="#1762c5"
      />
    </div>
  );
}
