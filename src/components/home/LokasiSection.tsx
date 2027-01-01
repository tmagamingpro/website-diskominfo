import { getSettings } from "@/lib/repositories/content-repository";
import { Icon } from "@/components/ui/Icon";
import { LeafletOfficeMap } from "@/components/home/LeafletOfficeMap";

export async function LokasiSection() {
  const settings = await getSettings();

  return (
    <section className="location-section" aria-labelledby="location-title">
      <div className="location-inner">
        <div className="section-heading">
          <span className="eyebrow">Kunjungi kami</span>
          <h2 id="location-title">Lokasi Kantor</h2>
        </div>
        <div className="location-content">
          <div className="map-card">
            <LeafletOfficeMap latitude={settings.latitude} longitude={settings.longitude} />
          </div>
          <div className="address-card">
            <span className="address-icon">
              <Icon name="building" size={29} />
            </span>
            <span className="eyebrow">Alamat</span>
            <address className="whitespace-pre-line">{settings.address}</address>
            {settings.maps_url && (
              <a className="location-button" href={settings.maps_url} target="_blank" rel="noreferrer">
                <Icon name="pin" size={23} /> Cari Lokasi
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
