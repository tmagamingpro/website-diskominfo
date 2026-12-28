import { wrap } from "./model";
import type { Metrics, Settings, Slot } from "./types";

export function calculateMetrics(
  slots: Slot[],
  height: number,
  settings: Settings,
): Metrics {
  const cardH = Math.max(24, settings.cardHeight * height);
  const fixedAspect =
    settings.fit === "natural"
      ? undefined
      : {
          portrait: 0.75,
          square: 1,
          landscape: 4 / 3,
        }[settings.fit];
  const widths = slots.map((slot) => (fixedAspect || slot.aspect) * cardH);
  const centers: number[] = [];
  let cursor = 0;

  for (const width of widths) {
    centers.push(cursor + width / 2);
    cursor += width + settings.gap;
  }

  return {
    cardH,
    widths,
    centers,
    gap: settings.gap,
    loop: Math.max(cursor, 1),
  };
}

export function findNearestIndex(metrics: Metrics, position: number): number {
  let bestIndex = 0;
  let bestDistance = Infinity;

  for (let index = 0; index < metrics.centers.length; index++) {
    const distance = Math.abs(
      wrap(metrics.centers[index] - position, metrics.loop),
    );
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  }

  return bestIndex;
}

export function snapToNearest(metrics: Metrics, position: number): number {
  const index = findNearestIndex(metrics, position);
  return position + wrap(metrics.centers[index] - position, metrics.loop);
}

export function remapPosition(
  from: Metrics,
  to: Metrics,
  position: number,
): number {
  const index = findNearestIndex(from, position);
  const offset = wrap(position - from.centers[index], from.loop);
  const cycles = Math.round(
    (position - offset - from.centers[index]) / from.loop,
  );

  return (
    cycles * to.loop +
    to.centers[index] +
    offset * (to.widths[index] / from.widths[index])
  );
}
