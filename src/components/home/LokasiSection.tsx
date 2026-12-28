import { Icon } from "@/components/ui/Icon";

export function LokasiSection() {
  return (
    <section className="location-section" aria-labelledby="location-title">
      <div className="location-inner">
        <div className="section-heading">
          <span className="eyebrow">Kunjungi kami</span>
          <h2 id="location-title">Lokasi Kantor</h2>
        </div>
        <div className="location-content">
          <div
            className="map-card"
            role="img"
            aria-label="Ilustrasi peta lokasi kantor di Muara Enim"
          >
            <div className="map-grid" />
            <svg
              className="map-roads"
              viewBox="0 0 700 360"
              preserveAspectRatio="none"
            >
              <path d="M-20 100C120 160 140 45 270 105S410 200 720 70M40 380C180 290 200 230 310 270S480 350 720 220M240-20c30 100 80 150 110 220s55 100 50 180M580-20C500 80 510 180 420 250" />
              <path
                className="map-road-major"
                d="M-20 300C110 255 205 80 330 130s170 80 390-100"
              />
            </svg>
            <span className="map-label map-label-one">Muara Enim</span>
            <span className="map-label map-label-two">Taman Kota</span>
            <span className="map-label map-label-three">Jl. Ahmad Yani</span>
            <span className="map-marker">
              <Icon name="pin" size={25} />
            </span>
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
              href="https://maps.google.com/?q=Jl.+Ahmad+Yani+Muara+Enim"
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
