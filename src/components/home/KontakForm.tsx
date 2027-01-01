"use client";

import { useRef, useState } from "react";
import { sendContactMessage } from "@/app/actions/contact";
import FoldSend from "@/components/ui/FoldSend";
import { contactFieldNames } from "@/lib/types/contact";
import { PhoneNumberInput } from "./PhoneNumberInput";

export function KontakForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  // Mengganti key = mengosongkan input nomor telepon setelah terkirim
  const [sentCount, setSentCount] = useState(0);

  async function send() {
    setError("");
    const result = await sendContactMessage(new FormData(formRef.current!));
    if (result.error) {
      setError(result.error);
      throw new Error(result.error);
    }
    formRef.current?.reset();
    setSentCount((count) => count + 1);
  }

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
      <form className="contact-card" ref={formRef} onSubmit={(event) => event.preventDefault()}>
        {/* Jebakan bot: manusia tidak melihat kolom ini */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="contact-fields">
          <div className="contact-column">
            <label>
              Nama Lengkap
              <input
                name={contactFieldNames.name}
                autoComplete="name"
                placeholder="Nama lengkap"
                required
              />
            </label>
            <label>
              Email
              <input
                name={contactFieldNames.email}
                type="email"
                autoComplete="email"
                placeholder="nama@email.com"
                required
              />
            </label>
            <label>
              Nomor Telp.
              <PhoneNumberInput key={sentCount} />
            </label>
          </div>
          <div className="contact-column">
            <label>
              Pesan
              <input
                name={contactFieldNames.subject}
                placeholder="Judul pesan"
              />
            </label>
            <label className="message-label">
              <span className="sr-only">Isi pesan</span>
              <textarea
                name={contactFieldNames.message}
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
              onSend={send}
            />
            {error && (
              <p className="contact-integration-note" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
