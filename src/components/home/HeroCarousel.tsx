"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Icon } from "@/components/ui/Icon";
import { heroCarouselItems } from "@/lib/data/hero-carousel";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragRef = useRef({ pointerId: -1, startX: 0, moved: false });

  const show = (index: number) => {
    const count = heroCarouselItems.length;
    setActiveIndex((index + count) % count);
  };

  const move = (direction: -1 | 1) => show(activeIndex + direction);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroCarouselItems.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      moved: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    if (Math.abs(event.clientX - dragRef.current.startX) > 8)
      dragRef.current.moved = true;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 45) {
      setActiveIndex(
        (index) =>
          (index + (distance < 0 ? 1 : -1) + heroCarouselItems.length) %
          heroCarouselItems.length,
      );
    }
    drag.pointerId = -1;
    if (drag.moved)
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
  };

  const handlePointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current.pointerId = -1;
    dragRef.current.moved = false;
  };

  const previousIndex =
    (activeIndex - 1 + heroCarouselItems.length) % heroCarouselItems.length;
  const nextIndex = (activeIndex + 1) % heroCarouselItems.length;
  const active = heroCarouselItems[activeIndex];
  const previous = heroCarouselItems[previousIndex];
  const next = heroCarouselItems[nextIndex];

  return (
    <section className="home-carousel" aria-label="Berita pilihan">
      <div
        className="home-carousel-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={(event) => {
          if (dragRef.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            dragRef.current.moved = false;
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
        tabIndex={0}
        aria-label="Carousel berita. Gunakan tombol panah, klik panel samping, atau seret kartu."
      >
        <button
          className="home-carousel-preview home-carousel-preview-left"
          type="button"
          onClick={() => show(previousIndex)}
          aria-label={`Berita sebelumnya: ${previous.title}`}
        >
          <Image
            className="home-carousel-preview-image"
            src={previous.src}
            alt=""
            fill
            sizes="14vw"
            draggable={false}
          />
          <span>{previous.title}</span>
        </button>

        <article
          className="home-carousel-current"
          key={active.src}
          aria-live="polite"
        >
          <div className="home-carousel-media">
            <Image
              className="home-carousel-image"
              src={active.src}
              alt={active.alt}
              fill
              sizes="(max-width: 760px) 100vw, 34vw"
              priority
              draggable={false}
            />
            <span className="home-carousel-media-tag">DISKOMINFOSP</span>
          </div>
          <div className="home-carousel-copy">
            <h2 className="home-carousel-title">{active.title}</h2>
            <p>{active.subtitle}</p>
            <span className="home-carousel-source">
              Portal Resmi Pemerintah Kabupaten Muara Enim
            </span>
          </div>
        </article>

        <button
          className="home-carousel-preview home-carousel-preview-right"
          type="button"
          onClick={() => show(nextIndex)}
          aria-label={`Berita berikutnya: ${next.title}`}
        >
          <Image
            className="home-carousel-preview-image"
            src={next.src}
            alt=""
            fill
            sizes="14vw"
            draggable={false}
          />
          <span>{next.title}</span>
        </button>
      </div>

      <div className="home-carousel-controls" aria-label="Kontrol carousel">
        <button
          className="home-carousel-arrow home-carousel-arrow-prev"
          type="button"
          onClick={() => move(-1)}
          aria-label="Berita sebelumnya"
        >
          <Icon name="arrow" size={19} />
        </button>
        <div className="home-carousel-dots" aria-label="Pilih berita">
          {heroCarouselItems.map((item, index) => (
            <button
              className={`home-carousel-dot${activeIndex === index ? " is-active" : ""}`}
              key={item.title}
              type="button"
              onClick={() => show(index)}
              aria-label={`Berita ${index + 1}: ${item.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>
        <span className="home-carousel-count">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(heroCarouselItems.length).padStart(2, "0")}
        </span>
        <button
          className="home-carousel-arrow"
          type="button"
          onClick={() => move(1)}
          aria-label="Berita berikutnya"
        >
          <Icon name="arrow" size={19} />
        </button>
      </div>
    </section>
  );
}
