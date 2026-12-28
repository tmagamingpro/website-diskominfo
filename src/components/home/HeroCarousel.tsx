import FlexCarousel from "@/components/ui/FlexCarousel";
import { heroCarouselItems } from "@/lib/data/hero-carousel";

export function HeroCarousel() {
  return (
    <section
      className="home-hero relative isolate flex min-h-[700px] items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-0 pb-24 pt-28 text-white sm:min-h-[820px] sm:pb-32 sm:pt-32"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(4, 18, 39, 0.08) 0%, rgba(4, 18, 39, 0.18) 100%), url('/images/beranda/hero-bg.png')"
      }}
      aria-label="Informasi utama Kabupaten Muara Enim"
    >
      <div className="relative z-10 h-[480px] w-full max-w-none sm:h-[500px]">
        <FlexCarousel
          items={heroCarouselItems}
          preset="arch"
          intro="bloom"
          cardHeight={0.395}
          gap={40}
          squeeze={0.2}
          focusOnClick
          captions
          fit="landscape"
          radius={40}
          lensWidth={2}
          lensHeight={2}  
          tilt={0}
          roundness={1}
          bend={0.33}
          reach={0.36}
          curl="fall"
          dispersion={0.94}
          liquid={0}
          followCursor={false}
          autoplay
          interval={2.5}
          captureWheel={false}
          className="text-white"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-0 h-[185px] sm:h-[240px]" aria-hidden="true">
        <svg className="h-full w-full" viewBox="0 0 1440 240" preserveAspectRatio="none">
          <path
            fill="#d9a629"
            d="M0 132C190 43 327 73 516 126c233 65 498 70 924-126v240H0Z"
          />
          <path
            fill="#078fc3"
            d="M0 167c191-84 337-47 533-12 259 47 532 56 907-61v146H0Z"
          />
          <path
            fill="#159ac5"
            d="M0 193c205-83 354-42 559-13 270 39 546 34 881-60v120H0Z"
          />
          <path
            fill="#2360c4"
            d="M0 218c194-82 347-47 556-18 271 37 542 25 884-57v97H0Z"
          />
        </svg>
      </div>
    </section>
  );
}
