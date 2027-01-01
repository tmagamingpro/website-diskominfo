import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getServices } from "@/lib/repositories/content-repository";

export async function LayananInformasi() {
  const services = await getServices();

  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="services-inner">
        <div className="services-heading">
          <span className="eyebrow">Untuk masyarakat dan pemerintah</span>
          <h2 id="services-title">
            Layanan &amp; <em>Informasi</em>
          </h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <Link
              href={service.href}
              className="service-card"
              key={service.id}
            >
              <Icon name={service.icon} size={44} />
              <span className="service-copy">
                <strong>{service.name}</strong>
                <small>{service.description}</small>
              </span>
              <span className="service-arrow">
                <Icon name="arrow" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
