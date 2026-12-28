import { clamp01, easeInOut, easeOut, easeOutQuint } from "./model";
import type { IntroEffects, IntroState } from "./types";

export function getIntroEffects(
  introState: IntroState,
  width: number,
  height: number,
): IntroEffects {
  const progress = introState.running ? introState.t : introState.done ? 1 : 0;
  const effects: IntroEffects = {
    sceneAlpha: 1,
    strength: 1,
    card: null,
  };

  if (!introState.done && !introState.running) {
    effects.sceneAlpha = 0;
    effects.strength = 0;
    return effects;
  }
  if (progress >= 1) return effects;

  if (introState.kind === "rise") {
    effects.strength = easeInOut((progress - 0.3) / 0.65);
    effects.card = (relativePosition) => {
      const delay =
        Math.min(Math.abs(relativePosition) / (width * 0.6), 1) * 0.34;
      const localProgress = clamp01((progress - delay) / 0.6);

      return {
        alpha: clamp01(localProgress * 4),
        x: 0,
        y: (1 - easeOutQuint(localProgress)) * height * 0.62,
        scale: 0.5 + 0.5 * easeInOut((localProgress - 0.18) / 0.82),
      };
    };
  } else if (introState.kind === "bloom") {
    effects.strength = easeInOut((progress - 0.2) / 0.8);
    effects.card = (relativePosition) => {
      const delay =
        Math.min(Math.abs(relativePosition) / (width * 0.6), 1) * 0.25;
      const localProgress = easeOut((progress - delay) / 0.55);

      return {
        alpha: localProgress,
        x: 0,
        y: 0,
        scale: 0.92 + 0.08 * localProgress,
      };
    };
  } else if (introState.kind === "spin") {
    effects.sceneAlpha = easeOut(progress / 0.25);
    effects.strength = easeOut((progress - 0.55) / 0.45);
  } else if (introState.kind === "deal") {
    effects.strength = easeOut((progress - 0.45) / 0.5);
    effects.card = (relativePosition) => {
      const spread =
        Math.min(Math.abs(relativePosition) / (width * 0.6), 1) * 0.3;
      const localProgress = easeOut((progress - 0.12 - spread) / 0.5);

      return {
        alpha: easeOut((progress - spread) / 0.12),
        x: -relativePosition * (1 - localProgress),
        y: 0,
        scale: 1,
      };
    };
  } else {
    effects.sceneAlpha = easeOut(progress);
    effects.strength = easeOut(progress);
  }

  return effects;
}
