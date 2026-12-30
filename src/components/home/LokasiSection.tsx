import { Icon } from "@/components/ui/Icon";
import { LeafletOfficeMap } from "@/components/home/LeafletOfficeMap";

export function LokasiSection() {
  return (
    <section className="location-section" aria-labelledby="location-title">
      <div className="location-inner">
        <div className="section-heading">
          <span className="eyebrow">Kunjungi kami</span>
          <h2 id="location-title">Lokasi Kantor</h2>
        </div>
        <div className="location-content">
          <div className="map-card">
            <LeafletOfficeMap />
          </div>
          <div className="address-card">
            <span className="address-icon">
              <Icon name="building" size={29} />
            </span>
            <span className="eyebrow">Alamat</span>
            <address>
              Jl. Ahmad Yani No. 16, Pasar II
              <br />
              Muara Enim, Kabupaten Muara Enim
              <br />
              Sumatera Selatan 31313, Indonesia
            </address>
            <a
              className="location-button"
              href="https://maps.app.goo.gl/ph2FEXcNCDkeSEgp8"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="pin" size={23} /> Cari Lokasi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
