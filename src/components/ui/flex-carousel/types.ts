import type { CSSProperties } from "react";
import type { Texture } from "ogl";

export type BendPreset = "liquid" | "ribbon" | "vortex" | "arch";
export type CurlMode = "twist" | "rise" | "fall";
export type CarouselIntro = "rise" | "bloom" | "spin" | "deal" | "none";
export type CardFit = "natural" | "portrait" | "square" | "landscape";

export interface FlexCarouselItem {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

export interface PresetValues {
  lensWidth: number;
  lensHeight: number;
  tilt: number;
  roundness: number;
  bend: number;
  reach: number;
  curl: CurlMode;
  dispersion: number;
  liquid: number;
  followCursor: boolean;
}

export interface FlexCarouselProps extends Partial<PresetValues> {
  items?: FlexCarouselItem[];
  preset?: BendPreset;
  intro?: CarouselIntro;
  cardHeight?: number;
  gap?: number;
  radius?: number;
  fit?: CardFit;
  squeeze?: number;
  focusOnClick?: boolean;
  autoplay?: boolean;
  interval?: number;
  captions?: boolean;
  captureWheel?: boolean;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  className?: string;
  style?: CSSProperties;
}

export interface Settings extends PresetValues {
  intro: CarouselIntro;
  cardHeight: number;
  gap: number;
  radius: number;
  fit: CardFit;
  squeeze: number;
  focusOnClick: boolean;
  autoplay: boolean;
  interval: number;
  captureWheel: boolean;
}

export interface Slot {
  item: FlexCarouselItem;
  index: number;
  texture: Texture;
  aspect: number;
  loaded: boolean;
  failed: boolean;
  ready: number;
  color: number[];
  image: number[];
  dispose: () => void;
}

export interface Metrics {
  cardH: number;
  widths: number[];
  centers: number[];
  gap: number;
  loop: number;
}

export interface Instance {
  index: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export interface CardEffect {
  alpha: number;
  x: number;
  y: number;
  scale: number;
}

export interface IntroEffects {
  sceneAlpha: number;
  strength: number;
  card: ((rel: number) => CardEffect) | null;
}

export interface IntroState {
  kind: CarouselIntro | "fade";
  t: number;
  running: boolean;
  done: boolean;
  readyAt: number;
}

export interface Draw {
  i: number;
  rel: number;
  x: number;
  y: number;
  cw: number;
  ch: number;
  alpha: number;
}

export interface Engine {
  wake: () => void;
  setItems: (items: FlexCarouselItem[]) => void;
}

export interface Callbacks {
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
}
