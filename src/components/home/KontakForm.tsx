import FoldSend from "@/components/ui/FoldSend";
import { PhoneNumberInput } from "./PhoneNumberInput";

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
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nama@email.com"
                required
              />
            </label>
            <label>
              Nomor Telp.
              <PhoneNumberInput />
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
                required
              />
            </label>
            <FoldSend
              className="send-button"
              label="Kirim Pesan"
              pendingLabel="Mengirim..."
              successLabel="Terkirim"
              retryLabel="Coba Lagi"
              background="var(--navy)"
            />
          </div>
        </div>
      </form>
    </section>
  );
}
