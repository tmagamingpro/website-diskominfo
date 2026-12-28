export interface HeroCarouselItem {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export const heroCarouselItems: HeroCarouselItem[] = [
  {
    src: "/images/beranda/samplecarousel1.webp",
    alt: "Ilustrasi karakter anime dengan nuansa jingga",
    title: "Informasi Publik",
    subtitle: "Terbuka dan mudah diakses",
  },
  {
    src: "/images/beranda/samplecarousel2.webp",
    alt: "Ilustrasi karakter anime di bawah langit malam ungu",
    title: "Layanan Digital",
    subtitle: "Lebih dekat dengan masyarakat",
  },
  {
    src: "/images/beranda/samplecarousel3.webp",
    alt: "Ilustrasi karakter anime dengan latar biru bernuansa fantasi",
    title: "Berita dan Kegiatan",
    subtitle: "Kabar terbaru Muara Enim",
  },
];
