-- Isi awal, disalin dari konten situs saat ini
insert into public.programs (name, description, sort_order) values
  ('Program 01', 'Belum ada konten.', 1),
  ('Program 02', 'Belum ada konten.', 2),
  ('Program 03', 'Belum ada konten.', 3),
  ('Program 04', 'Belum ada konten.', 4),
  ('Program 05', 'Belum ada konten.', 5),
  ('Program 06', 'Belum ada konten.', 6);

insert into public.services (name, description, icon, href, sort_order) values
  ('Pengaduan dan Aspirasi', 'Sampaikan laporan, keluhan layanan publik, dan aspirasi untuk Muara Enim.', 'megaphone', 'https://latihan.lapor.go.id/instansi/pemerintah-kabupaten-muara-enim', 1),
  ('Informasi Publik', 'Akses keterbukaan informasi PPID dan data statistik Kabupaten Muara Enim.', 'search', 'https://ppid.muaraenimkab.go.id/alur-layanan', 2),
  ('Pemerintah', 'Fasilitasi subdomain, email dinas, dan jaringan internet untuk OPD dan desa.', 'building', '/profil', 3),
  ('Keamanan Siber', 'Dukungan keamanan informasi dan tanda tangan elektronik.', 'shield', '#kontak', 4),
  ('Umum', 'Layanan edukasi literasi digital masyarakat.', 'people', 'https://perpustakaan.muaraenimkab.go.id/opac', 5);

insert into public.missions (icon, text, sort_order) values
  ('people', 'Meningkatkan Kualitas Sumber Daya Manusia yang Mandiri dan Berdaya Saing', 1),
  ('building', 'Mewujudkan Pertumbuhan Ekonomi Daerah yang Tangguh dan Inklusif', 2),
  ('globe', 'Meningkatkan Infrastruktur dan Suprastruktur Dasar yang Unggul dan Merata', 3),
  ('shield', 'Meningkatkan Kualitas Lingkungan Hidup, Memperkuat Ketahanan Bencana dan Menjamin Stabilitas Keamanan dan Ketertiban Umum', 4),
  ('megaphone', 'Mewujudkan Tata Kelola Pemerintahan yang Profesional, Kredibel dan Berorientasi pada Peningkatan Pelayanan Publik', 5);

insert into public.profile_content (history, vision, tagline) values
  ('Dinas Komunikasi, Informatika, Statistik dan Persandian (Diskominfo-SP) Kabupaten Muara Enim merupakan Organisasi Perangkat Daerah (OPD) yang bertugas membantu Bupati dalam menyelenggarakan urusan pemerintahan di bidang komunikasi dan informatika, statistik sektoral, serta persandian daerah. Pada awal era otonomi daerah pasca-pembubaran Departemen Penerangan, fungsi pelayanan informasi publik, kehumasan, dan pengelolaan teknologi informasi di lingkungan Pemerintah Kabupaten Muara Enim masih melekat pada unit kerja di bawah Sekretariat Daerah.

Seiring diberlakukannya Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah dan Peraturan Pemerintah Nomor 18 Tahun 2016 tentang Perangkat Daerah, Pemerintah Kabupaten Muara Enim menetapkan Peraturan Daerah Nomor 2 Tahun 2016 yang menjadi tonggak resmi berdirinya Dinas Komunikasi dan Informatika sebagai dinas mandiri. Dalam perkembangannya, guna mengoptimalkan tata kelola Sistem Pemerintahan Berbasis Elektronik (SPBE), pengelolaan satu data daerah, dan keamanan informasi siber, kelembagaan instansi ini diperkuat dengan nomenklatur Dinas Komunikasi, Informatika, Statistik dan Persandian (Diskominfo-SP) yang kedudukan, tugas, fungsi, serta struktur organisasinya diatur lebih lanjut melalui Peraturan Bupati Muara Enim Nomor 18 Tahun 2023 dan Peraturan Daerah Nomor 6 Tahun 2024.', 'MUARA ENIM BANGKIT RAKYAT SEJAHTERA, MAJU DAN BERKELANJUTAN', 'MUARA ENIM BANGKIT RAKYAT SEJAHTERA "MEMBARA"');

insert into public.welcome_message (body, leader_name, leader_title, photo_url, closing) values
  ('Selamat datang di Portal Resmi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim. Kami menghadirkan informasi, layanan, dan dokumentasi kegiatan pemerintah daerah secara terbuka dan mudah diakses.

Semoga portal ini menjadi jembatan informasi yang bermanfaat bagi masyarakat dan seluruh pemangku kepentingan.', 'Vivi Mariani, S.Si., M.Bmd., A.Pt.', 'Kepala Dinas', null, 'Salam,');

insert into public.site_settings (agency_name, logo_url, address, latitude, longitude, maps_url, phone, email, instagram_url, youtube_url, facebook_url) values
  ('Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim', null, 'Jl. Ahmad Yani No. 16, Pasar II
Muara Enim, Kabupaten Muara Enim
Sumatera Selatan 31313, Indonesia', -3.655, 103.7769, 'https://maps.app.goo.gl/ph2FEXcNCDkeSEgp8', null, null, 'https://www.instagram.com/diskominfosp_muaraenim/', 'https://www.youtube.com/@kominfo.muaraenim', null);
