// Dipakai hanya saat Supabase belum dikonfigurasi (isi sama dengan situs lama).
import type { Mission, Program, Profile, Service, SiteSettings, Welcome } from "@/lib/types/content";

export const defaultPrograms: Program[] = [
  {
    "id": "program-1",
    "name": "Program 01",
    "description": "Belum ada konten."
  },
  {
    "id": "program-2",
    "name": "Program 02",
    "description": "Belum ada konten."
  },
  {
    "id": "program-3",
    "name": "Program 03",
    "description": "Belum ada konten."
  },
  {
    "id": "program-4",
    "name": "Program 04",
    "description": "Belum ada konten."
  },
  {
    "id": "program-5",
    "name": "Program 05",
    "description": "Belum ada konten."
  },
  {
    "id": "program-6",
    "name": "Program 06",
    "description": "Belum ada konten."
  }
];

export const defaultServices: Service[] = [
  {
    "id": "service-1",
    "name": "Pengaduan dan Aspirasi",
    "description": "Sampaikan laporan, keluhan layanan publik, dan aspirasi untuk Muara Enim.",
    "icon": "megaphone",
    "href": "https://latihan.lapor.go.id/instansi/pemerintah-kabupaten-muara-enim"
  },
  {
    "id": "service-2",
    "name": "Informasi Publik",
    "description": "Akses keterbukaan informasi PPID dan data statistik Kabupaten Muara Enim.",
    "icon": "search",
    "href": "https://ppid.muaraenimkab.go.id/alur-layanan"
  },
  {
    "id": "service-3",
    "name": "Pemerintah",
    "description": "Fasilitasi subdomain, email dinas, dan jaringan internet untuk OPD dan desa.",
    "icon": "building",
    "href": "/profil"
  },
  {
    "id": "service-4",
    "name": "Keamanan Siber",
    "description": "Dukungan keamanan informasi dan tanda tangan elektronik.",
    "icon": "shield",
    "href": "#kontak"
  },
  {
    "id": "service-5",
    "name": "Umum",
    "description": "Layanan edukasi literasi digital masyarakat.",
    "icon": "people",
    "href": "https://perpustakaan.muaraenimkab.go.id/opac"
  }
];

export const defaultMissions: Mission[] = [
  {
    "id": "mission-1",
    "icon": "people",
    "text": "Meningkatkan Kualitas Sumber Daya Manusia yang Mandiri dan Berdaya Saing"
  },
  {
    "id": "mission-2",
    "icon": "building",
    "text": "Mewujudkan Pertumbuhan Ekonomi Daerah yang Tangguh dan Inklusif"
  },
  {
    "id": "mission-3",
    "icon": "globe",
    "text": "Meningkatkan Infrastruktur dan Suprastruktur Dasar yang Unggul dan Merata"
  },
  {
    "id": "mission-4",
    "icon": "shield",
    "text": "Meningkatkan Kualitas Lingkungan Hidup, Memperkuat Ketahanan Bencana dan Menjamin Stabilitas Keamanan dan Ketertiban Umum"
  },
  {
    "id": "mission-5",
    "icon": "megaphone",
    "text": "Mewujudkan Tata Kelola Pemerintahan yang Profesional, Kredibel dan Berorientasi pada Peningkatan Pelayanan Publik"
  }
];

export const defaultProfile: Profile = {
  "history": "Dinas Komunikasi, Informatika, Statistik dan Persandian (Diskominfo-SP) Kabupaten Muara Enim merupakan Organisasi Perangkat Daerah (OPD) yang bertugas membantu Bupati dalam menyelenggarakan urusan pemerintahan di bidang komunikasi dan informatika, statistik sektoral, serta persandian daerah. Pada awal era otonomi daerah pasca-pembubaran Departemen Penerangan, fungsi pelayanan informasi publik, kehumasan, dan pengelolaan teknologi informasi di lingkungan Pemerintah Kabupaten Muara Enim masih melekat pada unit kerja di bawah Sekretariat Daerah.\n\nSeiring diberlakukannya Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah dan Peraturan Pemerintah Nomor 18 Tahun 2016 tentang Perangkat Daerah, Pemerintah Kabupaten Muara Enim menetapkan Peraturan Daerah Nomor 2 Tahun 2016 yang menjadi tonggak resmi berdirinya Dinas Komunikasi dan Informatika sebagai dinas mandiri. Dalam perkembangannya, guna mengoptimalkan tata kelola Sistem Pemerintahan Berbasis Elektronik (SPBE), pengelolaan satu data daerah, dan keamanan informasi siber, kelembagaan instansi ini diperkuat dengan nomenklatur Dinas Komunikasi, Informatika, Statistik dan Persandian (Diskominfo-SP) yang kedudukan, tugas, fungsi, serta struktur organisasinya diatur lebih lanjut melalui Peraturan Bupati Muara Enim Nomor 18 Tahun 2023 dan Peraturan Daerah Nomor 6 Tahun 2024.",
  "vision": "MUARA ENIM BANGKIT RAKYAT SEJAHTERA, MAJU DAN BERKELANJUTAN",
  "tagline": "MUARA ENIM BANGKIT RAKYAT SEJAHTERA \"MEMBARA\""
};

export const defaultWelcome: Welcome = {
  "body": "Selamat datang di Portal Resmi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim. Kami menghadirkan informasi, layanan, dan dokumentasi kegiatan pemerintah daerah secara terbuka dan mudah diakses.\n\nSemoga portal ini menjadi jembatan informasi yang bermanfaat bagi masyarakat dan seluruh pemangku kepentingan.",
  "leader_name": "Vivi Mariani, S.Si., M.Bmd., A.Pt.",
  "leader_title": "Kepala Dinas",
  "photo_url": null,
  "closing": "Salam,"
};

export const defaultSettings: SiteSettings = {
  "agency_name": "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim",
  "logo_url": null,
  "address": "Jl. Ahmad Yani No. 16, Pasar II\nMuara Enim, Kabupaten Muara Enim\nSumatera Selatan 31313, Indonesia",
  "latitude": -3.655,
  "longitude": 103.7769,
  "maps_url": "https://maps.app.goo.gl/ph2FEXcNCDkeSEgp8",
  "phone": null,
  "email": null,
  "instagram_url": "https://www.instagram.com/diskominfosp_muaraenim/",
  "youtube_url": "https://www.youtube.com/@kominfo.muaraenim",
  "facebook_url": null
};
