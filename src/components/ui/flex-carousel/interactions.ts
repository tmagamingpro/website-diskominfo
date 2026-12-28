import type {
  Callbacks,
  FlexCarouselItem,
  Instance,
  Metrics,
  Settings,
  Slot,
} from "./types";

interface CurrentRef<T> {
  current: T;
}

export interface MutableValue<T> {
  value: T;
}

export function createMutableValue<T>(
  read: () => T,
  write: (value: T) => void,
): MutableValue<T> {
  return {
    get value() {
      return read();
    },
    set value(value: T) {
      write(value);
    },
  };
}

export interface PointerState {
  x: number;
  y: number;
  over: boolean;
  down: boolean;
  id: number;
  startX: number;
  startY: number;
  startPos: number;
  dragging: boolean;
  touch: boolean;
  samples: { x: number; t: number }[];
}

export interface FocusState {
  pending: number;
}

interface InteractionContext {
  container: HTMLDivElement;
  pointer: PointerState;
  focus: FocusState;
  settingsRef: CurrentRef<Settings | null>;
  callbacksRef: CurrentRef<Callbacks>;
  itemsRef: CurrentRef<FlexCarouselItem[]>;
  getSlots: () => Slot[];
  getInstances: () => Instance[];
  activeIndex: MutableValue<number>;
  position: MutableValue<number>;
  velocity: MutableValue<number>;
  goal: MutableValue<number>;
  mode: MutableValue<string>;
  wheelAt: MutableValue<number>;
  interactedAt: MutableValue<number>;
  width: MutableValue<number>;
  height: MutableValue<number>;
  dirty: MutableValue<boolean>;
  hasFocus: MutableValue<boolean>;
  metrics: (settings: Settings) => Metrics;
  snapPoint: (metrics: Metrics, position: number) => number;
  skipIntro: () => void;
  closeFocus: () => boolean;
  step: (metrics: Metrics, direction: number) => void;
  goTo: (metrics: Metrics, index: number) => void;
  openFocus: (index: number) => void;
  start: () => void;
}

export function createFlexCarouselInteractions(context: InteractionContext) {
  const { container, pointer, focus, settingsRef, callbacksRef, itemsRef } =
    context;

  const localPoint = (event: PointerEvent): [number, number] => {
    const rect = container.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== undefined && event.button > 0) return;
    context.skipIntro();
    const [x, y] = localPoint(event);
    pointer.down = true;
    pointer.id = event.pointerId;
    pointer.touch = event.pointerType === "touch";
    pointer.startX = x;
    pointer.startY = y;
    pointer.x = x;
    pointer.y = y;
    pointer.startPos = context.position.value;
    pointer.dragging = false;
    pointer.samples = [{ x, t: performance.now() }];
    context.interactedAt.value = performance.now();
    if (Math.abs(context.velocity.value) > 40) {
      context.goal.value = context.position.value;
      context.velocity.value = 0;
    }
    context.dirty.value = true;
    context.start();
  };

  const onPointerMove = (event: PointerEvent) => {
    const [x, y] = localPoint(event);
    pointer.x = x;
    pointer.y = y;
    pointer.over = true;

    if (pointer.down && event.pointerId === pointer.id) {
      const dx = x - pointer.startX;
      const dy = y - pointer.startY;
      const slop = pointer.touch ? 10 : 5;

      if (!pointer.dragging) {
        if (
          pointer.touch &&
          Math.abs(dy) > slop &&
          Math.abs(dy) > Math.abs(dx)
        ) {
          pointer.down = false;
          return;
        }

        if (Math.abs(dx) > slop) {
          pointer.dragging = true;
          pointer.startX = x;
          pointer.startPos = context.position.value;
          context.closeFocus();
          try {
            container.setPointerCapture(event.pointerId);
          } catch {
            pointer.dragging = true;
          }
          container.setAttribute("data-dragging", "");
        }
      }

      if (pointer.dragging) {
        context.position.value = pointer.startPos - (x - pointer.startX);
        context.goal.value = context.position.value;
        context.velocity.value = 0;
        const now = performance.now();
        pointer.samples.push({ x, t: now });
        while (pointer.samples.length > 2 && now - pointer.samples[0].t > 100) {
          pointer.samples.shift();
        }
      }
    }

    context.dirty.value = true;
    context.start();
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!pointer.down || event.pointerId !== pointer.id) return;
    pointer.down = false;
    container.removeAttribute("data-dragging");

    const settings = settingsRef.current;
    if (!settings) return;
    const metrics = context.metrics(settings);
    context.interactedAt.value = performance.now();

    if (pointer.dragging) {
      pointer.dragging = false;
      const now = performance.now();
      const first = pointer.samples[0];
      const lastSample = pointer.samples[pointer.samples.length - 1];
      let velocity = 0;

      if (
        first &&
        lastSample &&
        lastSample.t > first.t &&
        now - lastSample.t < 70
      ) {
        velocity =
          -((lastSample.x - first.x) / (lastSample.t - first.t)) * 1000;
      }

      context.velocity.value = velocity;
      const landing = context.snapPoint(
        metrics,
        context.position.value + velocity * 0.32,
      );
      context.goal.value = landing;
      if (
        Math.abs(velocity) > 400 &&
        Math.abs(landing - context.position.value) < 1
      ) {
        context.step(metrics, velocity > 0 ? 1 : -1);
      }
      context.mode.value = "spring";
      context.start();
      return;
    }

    if (context.closeFocus()) return;
    const [x, y] = localPoint(event);
    const hit = context
      .getInstances()
      .find(
        (instance) =>
          x >= instance.x0 &&
          x <= instance.x1 &&
          y >= instance.y0 &&
          y <= instance.y1,
      );
    if (!hit) return;

    if (
      hit.index === context.activeIndex.value &&
      Math.abs(context.goal.value - context.position.value) < 2
    ) {
      callbacksRef.current.onSelect?.(hit.index, itemsRef.current[hit.index]);
      if (settings.focusOnClick) context.openFocus(hit.index);
    } else {
      const relativePosition = (hit.x0 + hit.x1) / 2 - context.width.value / 2;
      context.goal.value = context.snapPoint(
        metrics,
        context.position.value + relativePosition,
      );
      context.mode.value = "spring";
      if (settings.focusOnClick) focus.pending = hit.index;
      context.start();
    }
  };

  const onPointerLeave = () => {
    pointer.over = false;
    context.dirty.value = true;
    context.start();
  };

  const onPointerCancel = () => {
    pointer.down = false;
    pointer.dragging = false;
    container.removeAttribute("data-dragging");
    const settings = settingsRef.current;
    if (!settings) return;
    context.goal.value = context.snapPoint(
      context.metrics(settings),
      context.position.value,
    );
    context.mode.value = "spring";
    context.start();
  };

  const onWheel = (event: WheelEvent) => {
    const settings = settingsRef.current;
    if (!settings || event.ctrlKey || !settings.captureWheel) return;

    let deltaX = event.deltaX;
    let deltaY = event.deltaY;
    if (event.shiftKey && Math.abs(deltaX) < Math.abs(deltaY)) {
      deltaX = deltaY;
      deltaY = 0;
    }

    const unit =
      event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? context.height.value
          : 1;
    const horizontal = Math.abs(deltaX) > Math.abs(deltaY);
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const overCard = context
      .getInstances()
      .some(
        (instance) =>
          x >= instance.x0 &&
          x <= instance.x1 &&
          y >= instance.y0 &&
          y <= instance.y1,
      );
    if (!overCard) return;

    event.preventDefault();
    context.skipIntro();
    context.interactedAt.value = performance.now();
    if (context.closeFocus()) return;

    const delta = Math.max(
      -120,
      Math.min(120, (horizontal ? deltaX : deltaY) * unit),
    );
    context.goal.value += delta * 1.25;
    context.mode.value = "wheel";
    context.wheelAt.value = performance.now();
    context.start();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const settings = settingsRef.current;
    if (!settings) return;
    const metrics = context.metrics(settings);

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      context.skipIntro();
      context.closeFocus();
      context.interactedAt.value = performance.now();
      context.step(metrics, 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      context.skipIntro();
      context.closeFocus();
      context.interactedAt.value = performance.now();
      context.step(metrics, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      context.closeFocus();
      context.goTo(metrics, 0);
    } else if (event.key === "End") {
      event.preventDefault();
      context.closeFocus();
      context.goTo(metrics, context.getSlots().length - 1);
    } else if (event.key === "Escape") {
      if (context.closeFocus()) event.preventDefault();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (context.closeFocus() || context.activeIndex.value < 0) return;
      callbacksRef.current.onSelect?.(
        context.activeIndex.value,
        itemsRef.current[context.activeIndex.value],
      );
      if (settings.focusOnClick) context.openFocus(context.activeIndex.value);
    }
  };

  const onFocus = () => {
    context.hasFocus.value = true;
  };

  const onBlur = () => {
    context.hasFocus.value = false;
  };

  const onVisibility = () => {
    if (!document.hidden) context.start();
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerLeave,
    onPointerCancel,
    onWheel,
    onKeyDown,
    onFocus,
    onBlur,
    onVisibility,
  };
}
