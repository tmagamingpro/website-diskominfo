import type { Field } from "./resources";

export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 100)
    .replace(/^-+|-+$/g, "");
}

// "2027-01-01T08:00" (WIB) <-> ISO
export const wibToIso = (value: string) => new Date(`${value}:00+07:00`).toISOString();
export const isoToWib = (iso: string) =>
  new Date(new Date(iso).getTime() + 7 * 3_600_000).toISOString().slice(0, 16);

// Validasi semua field kecuali gambar (diunggah terpisah)
type Values = Record<string, string | number | boolean | null>;

export function parseFields(
  fields: Field[],
  formData: FormData,
): { values: Values; error?: never } | { values?: never; error: string } {
  const values: Values = {};
  for (const field of fields) {
    if (field.type === "image") continue;
    const raw = String(formData.get(field.name) ?? "").trim().replace(/\r\n/g, "\n");
    const fail = (reason: string) => ({ error: `${field.label} ${reason}.` });

    if (field.type === "checkbox") { values[field.name] = raw === "on"; continue; }
    if (!raw) {
      if (field.required) return fail("wajib diisi");
      values[field.name] =
        field.type === "number" ? 0 : ["datetime", "url", "email"].includes(field.type) ? null : "";
      continue;
    }
    if (field.type === "number") {
      const number = Number(raw);
      if (!Number.isFinite(number)) return fail("harus berupa angka");
      if (field.min !== undefined && number < field.min) return fail(`minimal ${field.min}`);
      if (field.max !== undefined && number > field.max) return fail(`maksimal ${field.max}`);
      values[field.name] = field.name === "sort_order" ? Math.trunc(number) : number;
      continue;
    }
    if (field.max && raw.length > field.max) return fail(`maksimal ${field.max} karakter`);
    if (field.type === "url" && !/^https?:\/\/\S+$/.test(raw)) return fail("harus diawali http:// atau https://");
    if (field.type === "link" && !/^(https?:\/\/|\/|#)\S*$/.test(raw)) return fail("harus diawali https://, /, atau #");
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) return fail("tidak valid");
    if (field.type === "select" && !field.options?.some(([value]) => value === raw)) return fail("tidak valid");
    if (field.type === "datetime") {
      if (Number.isNaN(Date.parse(`${raw}:00+07:00`))) return fail("tidak valid");
      values[field.name] = wibToIso(raw);
      continue;
    }
    values[field.name] = raw;
  }
  return { values };
}
