import type { Role } from "./auth";

export type FieldType =
  | "text" | "textarea" | "email" | "url" | "link" | "number"
  | "checkbox" | "select" | "image" | "datetime";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  min?: number;
  options?: [value: string, label: string][];
  help?: string;
};

export type Resource = {
  table: string;
  title: string;
  role: Role;
  single?: boolean;
  titleColumn?: string;
  order?: { column: string; ascending: boolean };
  fields: Field[];
};

const icons: [string, string][] = [
  "globe", "megaphone", "search", "building", "shield", "people",
  "calendar", "video", "trophy", "user", "phone", "mail", "pin", "send",
].map((name) => [name, name]);

const order: Field = { name: "sort_order", label: "Urutan tampil", type: "number" };
const active: Field = { name: "is_active", label: "Aktif (tampil di situs)", type: "checkbox" };
const byOrder = { column: "sort_order", ascending: true };

export const resources: Record<string, Resource> = {
  artikel: {
    table: "articles", title: "Artikel", role: "editor", titleColumn: "title",
    order: { column: "created_at", ascending: false },
    fields: [
      { name: "title", label: "Judul", type: "text", required: true, max: 200 },
      { name: "slug", label: "Slug", type: "text", max: 120, help: "Kosongkan agar dibuat otomatis dari judul." },
      { name: "summary", label: "Ringkasan", type: "textarea", required: true, max: 400 },
      { name: "content", label: "Isi", type: "textarea", required: true, max: 50000, help: "Pisahkan paragraf dengan satu baris kosong." },
      { name: "image_url", label: "Gambar sampul", type: "image", help: "JPG, PNG, atau WebP, maks. 3 MB." },
      { name: "image_alt", label: "Teks alternatif gambar", type: "text", max: 200 },
      { name: "status", label: "Status", type: "select", options: [["draft", "Draft"], ["published", "Terbit"], ["archived", "Arsip"]] },
      { name: "published_at", label: "Tanggal terbit (WIB)", type: "datetime", help: "Kosongkan = saat diterbitkan. Tanggal di masa depan = terjadwal." },
    ],
  },
  program: {
    table: "programs", title: "Program", role: "editor", titleColumn: "name", order: byOrder,
    fields: [
      { name: "name", label: "Nama program", type: "text", required: true, max: 100 },
      { name: "description", label: "Deskripsi", type: "textarea", required: true, max: 500 },
      order, active,
    ],
  },
  layanan: {
    table: "services", title: "Layanan & Informasi", role: "editor", titleColumn: "name", order: byOrder,
    fields: [
      { name: "name", label: "Nama layanan", type: "text", required: true, max: 100 },
      { name: "description", label: "Deskripsi", type: "textarea", required: true, max: 300 },
      { name: "icon", label: "Ikon", type: "select", options: icons },
      { name: "href", label: "Tautan tujuan", type: "link", required: true, max: 500, help: "https://..., /halaman, atau #bagian" },
      order, active,
    ],
  },
  misi: {
    table: "missions", title: "Misi", role: "superadmin", titleColumn: "text", order: byOrder,
    fields: [
      { name: "text", label: "Isi misi", type: "textarea", required: true, max: 400 },
      { name: "icon", label: "Ikon", type: "select", options: icons },
      order,
    ],
  },
};

export const settingsPages: Record<string, Resource> = {
  profil: {
    table: "profile_content", title: "Profil instansi", role: "superadmin", single: true,
    fields: [
      { name: "history", label: "Sejarah", type: "textarea", required: true, max: 20000, help: "Pisahkan paragraf dengan satu baris kosong." },
      { name: "vision", label: "Visi", type: "textarea", required: true, max: 500 },
      { name: "tagline", label: "Tagline", type: "text", required: true, max: 200 },
    ],
  },
  sambutan: {
    table: "welcome_message", title: "Kata pengantar", role: "superadmin", single: true,
    fields: [
      { name: "body", label: "Teks pengantar", type: "textarea", required: true, max: 5000 },
      { name: "leader_name", label: "Nama kepala dinas", type: "text", required: true, max: 150 },
      { name: "leader_title", label: "Jabatan", type: "text", required: true, max: 100 },
      { name: "photo_url", label: "Foto", type: "image" },
      { name: "closing", label: "Salam/penutup", type: "text", required: true, max: 100 },
    ],
  },
  kantor: {
    table: "site_settings", title: "Identitas & kontak kantor", role: "superadmin", single: true,
    fields: [
      { name: "agency_name", label: "Nama instansi", type: "text", required: true, max: 200 },
      { name: "logo_url", label: "Logo", type: "image" },
      { name: "address", label: "Alamat", type: "textarea", required: true, max: 500 },
      { name: "latitude", label: "Latitude", type: "number", required: true, min: -90, max: 90 },
      { name: "longitude", label: "Longitude", type: "number", required: true, min: -180, max: 180 },
      { name: "maps_url", label: "Tautan Google Maps", type: "url", max: 500 },
      { name: "phone", label: "Telepon", type: "text", max: 30 },
      { name: "email", label: "Email", type: "email", max: 200 },
      { name: "instagram_url", label: "Instagram", type: "url", max: 500 },
      { name: "youtube_url", label: "YouTube", type: "url", max: 500 },
      { name: "facebook_url", label: "Facebook", type: "url", max: 500 },
    ],
  },
};
