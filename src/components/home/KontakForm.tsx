import { Icon } from "@/components/ui/Icon";

export function KontakForm() {
  return (
    <section
      className="contact-section"
      id="kontak"
      aria-labelledby="contact-title"
    >
      <div className="section-heading centered">
        <span className="eyebrow">Kami siap mendengar</span>
        <h2 id="contact-title">Contact Us</h2>
        <span className="heading-rule" />
      </div>
      <form className="contact-card">
        <div className="contact-fields">
          <div className="contact-column">
            <label>
              Nama Lengkap
              <input
                name="name"
                autoComplete="name"
                placeholder="Nama lengkap"
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nama@email.com"
              />
            </label>
            <label>
              Nomor Telp.
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="08xx xxxx xxxx"
              />
            </label>
          </div>
          <div className="contact-column">
            <label>
              Pesan
              <input name="subject" placeholder="Judul pesan" />
            </label>
            <label className="message-label">
              <span className="sr-only">Isi pesan</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Tuliskan pesan Anda..."
              />
            </label>
            <button className="send-button" type="button">
              <Icon name="send" size={21} /> Kirim Pesan
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
