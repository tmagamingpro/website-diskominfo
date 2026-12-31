"use client";

import { useState } from "react";
import { contactFieldNames } from "@/lib/types/contact";

export function PhoneNumberInput() {
  const [phone, setPhone] = useState("");

  return (
    <input
      name={contactFieldNames.phone}
      type="tel"
      inputMode="numeric"
      autoComplete="tel"
      placeholder="08xx xxxx xxxx"
      pattern="[0-9]+"
      title="Nomor telepon hanya boleh berisi angka."
      value={phone}
      onChange={(event) =>
        setPhone(event.currentTarget.value.replace(/\D/g, ""))
      }
      required
    />
  );
}
